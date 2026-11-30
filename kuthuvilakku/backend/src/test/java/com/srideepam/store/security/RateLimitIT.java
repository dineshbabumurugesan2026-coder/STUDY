package com.srideepam.store.security;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.srideepam.store.ITBase;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;

@TestPropertySource(properties = {"app.rate-limits.orders-per-10min=3", "app.rate-limits.login-per-15min=2"})
class RateLimitIT extends ITBase {
    @Test
    void ordersAreLimitedPerIp() throws Exception {
        String body = orderBody(sizeId("ag", 2), 1);
        for (int i = 0; i < 3; i++) {
            mvc.perform(post("/api/v1/orders").header("Idempotency-Key", UUID.randomUUID().toString())
                    .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isCreated());
        }
        mvc.perform(post("/api/v1/orders").header("Idempotency-Key", UUID.randomUUID().toString())
                        .contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isTooManyRequests()).andExpect(header().exists("Retry-After"));
        // another address is not affected
        mvc.perform(post("/api/v1/orders").with(r -> { r.setRemoteAddr("203.0.113.9"); return r; })
                .header("Idempotency-Key", UUID.randomUUID().toString())
                .contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isCreated());
    }

    @Test
    void loginIsLimitedPerIp() throws Exception {
        for (int i = 0; i < 2; i++) login("owner", "wrong one " + i, null);
        var c = mvc.perform(get("/api/v1/admin/csrf")).andReturn().getResponse().getCookie("XSRF-TOKEN");
        mvc.perform(post("/api/v1/admin/session").cookie(c).header("X-XSRF-TOKEN", c.getValue()).contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"owner\",\"password\":\"lamp lighting at dusk 2026\"}")).andExpect(status().isTooManyRequests());
    }
}
