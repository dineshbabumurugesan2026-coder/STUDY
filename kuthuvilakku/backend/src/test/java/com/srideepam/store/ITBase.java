package com.srideepam.store;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.flyway.FlywayMigrationStrategy;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;

/** Runs against a real PostgreSQL (see application-test.yml). The schema is rebuilt once per test context. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import(ITBase.CleanDb.class)
public abstract class ITBase {
    @TestConfiguration
    static class CleanDb {
        @Bean
        FlywayMigrationStrategy cleanThenMigrate() {
            return f -> { f.clean(); f.migrate(); };
        }
    }

    @Autowired protected MockMvc mvc;
    @Autowired protected ObjectMapper json;
    @Autowired protected JdbcTemplate jdbc;

    protected long sizeId(String slug, int height) {
        return jdbc.queryForObject("SELECT s.id FROM product_size s JOIN product p ON p.id = s.product_id WHERE p.slug = ? AND s.height_in = ?",
                Long.class, slug, height);
    }

    protected String orderBody(long sizeId, int qty) {
        return orderBody(sizeId, qty, "9876543210");
    }

    protected String orderBody(long sizeId, int qty, String phone) {
        return """
                {"name":"Meena Raman","phone":"%s","city":"Madurai","address":"12 North Masi Street, near the temple",
                 "pincode":"625001","notes":"Please pack well","lines":[{"sizeId":%d,"quantity":%d}]}"""
                .formatted(phone, sizeId, qty);
    }

    protected MockHttpServletResponse postOrder(String body) throws Exception {
        return mvc.perform(post("/api/v1/orders").header("Idempotency-Key", UUID.randomUUID().toString())
                .contentType(MediaType.APPLICATION_JSON).content(body)).andReturn().getResponse();
    }

    protected JsonNode read(MockHttpServletResponse r) throws Exception {
        return json.readTree(r.getContentAsString());
    }

    /** Admin login the way the admin page does it: fetch CSRF token, then post credentials with it. */
    protected record Session(org.springframework.mock.web.MockHttpSession session, Cookie xsrf) {}

    protected Session login(String user, String password, String code) throws Exception {
        var c = mvc.perform(get("/api/v1/admin/csrf")).andReturn().getResponse();
        Cookie xsrf = c.getCookie("XSRF-TOKEN");
        var result = mvc.perform(post("/api/v1/admin/session").cookie(xsrf).header("X-XSRF-TOKEN", xsrf.getValue())
                .contentType(MediaType.APPLICATION_JSON)
                .content(json.writeValueAsString(java.util.Map.of("username", user, "password", password, "code", code == null ? "" : code))))
                .andReturn();
        if (result.getResponse().getStatus() != 200) return null;
        // MockMvc keeps the session as an object, not a cookie. The CSRF token is replaced on login: fetch the new one.
        var session = (org.springframework.mock.web.MockHttpSession) result.getRequest().getSession(false);
        var c2 = mvc.perform(get("/api/v1/admin/csrf").session(session)).andReturn().getResponse();
        return new Session(session, c2.getCookie("XSRF-TOKEN"));
    }
}
