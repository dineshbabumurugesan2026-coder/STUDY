package com.srideepam.store.admin;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.srideepam.store.ITBase;
import com.srideepam.store.security.Totp;
import java.net.URI;
import java.time.Instant;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;

class AdminSecurityIT extends ITBase {
    static final String OWNER_PW = "lamp lighting at dusk 2026";
    @Autowired PasswordEncoder encoder;

    private void addAdmin(String name, String pw) {
        jdbc.update("INSERT INTO admin_user (username, password_hash) VALUES (?, ?) ON CONFLICT DO NOTHING", name, encoder.encode(pw));
    }

    @Test
    void adminApiNeedsLogin() throws Exception {
        mvc.perform(get("/api/v1/admin/orders")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/v1/admin/enquiries")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/v1/admin/audit")).andExpect(status().isUnauthorized());
    }

    @Test
    void loginWithoutCsrfTokenIsRefused() throws Exception {
        mvc.perform(post("/api/v1/admin/session").contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"owner\",\"password\":\"" + OWNER_PW + "\"}")).andExpect(status().isForbidden());
    }

    @Test
    void bootstrappedOwnerCanLogInSeeOrdersAndChangeStatus() throws Exception {
        String code = read(postOrder(orderBody(sizeId("bl", 6), 3))).get("code").asText();
        Session s = login("owner", OWNER_PW, null);
        assertThat(s).isNotNull();
        mvc.perform(get("/api/v1/admin/orders").session(s.session()))
                .andExpect(status().isOk()).andExpect(jsonPath("$.items[0].phone").exists());

        // writes need the CSRF header as well as the session cookie
        mvc.perform(patch("/api/v1/admin/orders/" + code + "/status").session(s.session())
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"CONFIRMED\"}")).andExpect(status().isForbidden());
        mvc.perform(patch("/api/v1/admin/orders/" + code + "/status").session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"DELIVERED\"}")).andExpect(status().isConflict());

        long id = sizeId("bl", 6);
        int before = jdbc.queryForObject("SELECT stock FROM product_size WHERE id = ?", Integer.class, id);
        mvc.perform(patch("/api/v1/admin/orders/" + code + "/status").session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"CANCELLED\"}")).andExpect(status().isOk());
        assertThat(jdbc.queryForObject("SELECT stock FROM product_size WHERE id = ?", Integer.class, id)).isEqualTo(before + 3);
        assertThat(jdbc.queryForObject("SELECT count(*) FROM audit_log WHERE action = 'ORDER_STATUS' AND target = ?", Integer.class, code)).isEqualTo(1);
    }

    @Test
    void sizeUpdateUsesVersionToStopLostUpdates() throws Exception {
        Session s = login("owner", OWNER_PW, null);
        long id = sizeId("ks", 6);
        long version = jdbc.queryForObject("SELECT version FROM product_size WHERE id = ?", Long.class, id);
        String body = "{\"pricePaise\":80000,\"stock\":50,\"active\":true,\"version\":" + version + "}";
        mvc.perform(put("/api/v1/admin/sizes/" + id).session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isOk()).andExpect(jsonPath("$.pricePaise").value(80000));
        mvc.perform(put("/api/v1/admin/sizes/" + id).session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isConflict());
        // the public catalogue shows the new price straight away (cache evicted)
        mvc.perform(get("/api/v1/products/ks")).andExpect(jsonPath("$.sizes[0].pricePaise").value(80000));
    }

    @Test
    void fiveWrongPasswordsLockTheAccount() throws Exception {
        addAdmin("clerk", "a long enough clerk password");
        for (int i = 0; i < 5; i++) assertThat(login("clerk", "wrong password guess " + i, null)).isNull();
        assertThat(login("clerk", "a long enough clerk password", null)).isNull();   // right password, still locked
        jdbc.update("UPDATE admin_user SET locked_until = now() - interval '1 minute' WHERE username = 'clerk'");
        assertThat(login("clerk", "a long enough clerk password", null)).isNotNull();
    }

    @Test
    void unknownUserGetsTheSameAnswer() throws Exception {
        var c = mvc.perform(get("/api/v1/admin/csrf")).andReturn().getResponse().getCookie("XSRF-TOKEN");
        mvc.perform(post("/api/v1/admin/session").cookie(c).header("X-XSRF-TOKEN", c.getValue()).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"nobody\",\"password\":\"whatever whatever\"}"))
                .andExpect(status().isUnauthorized()).andExpect(jsonPath("$.detail").value("Wrong username, password or code"));
    }

    @Test
    void twoFactorLogin() throws Exception {
        addAdmin("manager", "manager passphrase for tests");
        Session s = login("manager", "manager passphrase for tests", null);
        var setup = mvc.perform(post("/api/v1/admin/totp/setup").session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content("")).andExpect(status().isOk()).andReturn().getResponse();
        String uri = read(setup).get("otpauthUri").asText();
        String secret = URI.create(uri).getQuery().split("secret=")[1].split("&")[0];
        long now = Instant.now().getEpochSecond();
        String code = Totp.code(secret, Totp.currentStep(now));
        mvc.perform(post("/api/v1/admin/totp/confirm").session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue())
                .contentType(MediaType.APPLICATION_JSON).content("{\"code\":\"" + code + "\"}")).andExpect(status().isOk());
        // the secret is stored encrypted, not as the base32 text
        assertThat(jdbc.queryForObject("SELECT totp_secret_enc FROM admin_user WHERE username='manager'", String.class)).doesNotContain(secret);

        assertThat(login("manager", "manager passphrase for tests", null)).isNull();          // password alone is not enough
        assertThat(login("manager", "manager passphrase for tests", code)).isNull();          // code already used
        String next = Totp.code(secret, Totp.currentStep(now) + 1);
        assertThat(login("manager", "manager passphrase for tests", next)).isNotNull();
    }

    @Test
    void logoutEndsTheSession() throws Exception {
        Session s = login("owner", OWNER_PW, null);
        mvc.perform(delete("/api/v1/admin/session").session(s.session()).cookie(s.xsrf()).header("X-XSRF-TOKEN", s.xsrf().getValue()))
                .andExpect(status().isNoContent());
        mvc.perform(get("/api/v1/admin/me").session(s.session())).andExpect(status().isUnauthorized());
    }
}
