package com.srideepam.store;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

class StoreApiIT extends ITBase {

    @Test
    void catalogIsPublicCachedAndHidesStockCounts() throws Exception {
        var r = mvc.perform(get("/api/v1/products")).andExpect(status().isOk())
                .andExpect(header().string("Cache-Control", "max-age=60, public"))
                .andExpect(jsonPath("$.products.length()").value(12))
                .andExpect(jsonPath("$.slabs.length()").value(4))
                .andReturn().getResponse();
        JsonNode size = read(r).get("products").get(0).get("sizes").get(0);
        assertThat(size.has("inStock")).isTrue();
        assertThat(size.has("stock")).isFalse();
        mvc.perform(get("/api/v1/products/nk")).andExpect(status().isOk()).andExpect(jsonPath("$.name").value("Nachiyar Kovil Kuthuvilakku"));
        mvc.perform(get("/api/v1/products/nk' OR '1'='1")).andExpect(status().isNotFound());
    }

    @Test
    void previewAppliesSlabsAndShippingOnTheServer() throws Exception {
        long id = sizeId("km", 6); // ₹690
        mvc.perform(post("/api/v1/orders/preview").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"lines\":[{\"sizeId\":" + id + ",\"quantity\":2}]}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.subtotalPaise").value(138000))
                .andExpect(jsonPath("$.discountPaise").value(0))
                .andExpect(jsonPath("$.shippingPaise").value(9900))        // under ₹1,999
                .andExpect(jsonPath("$.totalPaise").value(147900))
                .andExpect(jsonPath("$.piecesToNextSlab").value(8));
        mvc.perform(post("/api/v1/orders/preview").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"lines\":[{\"sizeId\":" + id + ",\"quantity\":6},{\"sizeId\":" + id + ",\"quantity\":4}]}"))
                .andExpect(jsonPath("$.pieces").value(10))
                .andExpect(jsonPath("$.discountBp").value(1500))
                .andExpect(jsonPath("$.discountPaise").value(103500))
                .andExpect(jsonPath("$.shippingQuoted").value(false))      // wholesale: transport quoted later
                .andExpect(jsonPath("$.totalPaise").value(586500));
    }

    @Test
    void clientCannotSendItsOwnPrice() throws Exception {
        long id = sizeId("nk", 12);
        String body = "{\"lines\":[{\"sizeId\":" + id + ",\"quantity\":1,\"pricePaise\":1}]}";
        mvc.perform(post("/api/v1/orders/preview").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("malformed_json"));
    }

    @Test
    void orderIsIdempotentAndReservesStock() throws Exception {
        long id = sizeId("pr", 18); // stock 8
        String key = UUID.randomUUID().toString();
        String body = orderBody(id, 10);
        var first = mvc.perform(post("/api/v1/orders").header("Idempotency-Key", key).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value(org.hamcrest.Matchers.matchesPattern("SD-[0-9A-Z]{10}")))
                .andExpect(jsonPath("$.buyerType").value("WHOLESALE"))
                .andExpect(jsonPath("$.lines[0].readyQuantity").value(8))   // 8 from stock, 2 made to order
                .andReturn().getResponse();
        String code = read(first).get("code").asText();
        assertThat(jdbc.queryForObject("SELECT stock FROM product_size WHERE id = ?", Integer.class, id)).isZero();

        // same key, same body: the first order comes back, nothing new is created
        mvc.perform(post("/api/v1/orders").header("Idempotency-Key", key).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isOk()).andExpect(jsonPath("$.code").value(code));
        // same key, different body: refused
        mvc.perform(post("/api/v1/orders").header("Idempotency-Key", key).contentType(MediaType.APPLICATION_JSON).content(orderBody(id, 11)))
                .andExpect(status().isConflict());
        assertThat(jdbc.queryForObject("SELECT count(*) FROM customer_order WHERE idempotency_key = ?::uuid", Integer.class, key)).isEqualTo(1);
    }

    @Test
    void orderInputIsValidated() throws Exception {
        long id = sizeId("an", 10);
        assertThat(postOrder(orderBody(id, 1, "12345")).getStatus()).isEqualTo(400);              // bad phone
        assertThat(postOrder(orderBody(id, 0)).getStatus()).isEqualTo(400);                       // qty 0
        assertThat(postOrder(orderBody(id, 5001)).getStatus()).isEqualTo(400);                    // qty too big
        assertThat(postOrder(orderBody(999999, 1)).getStatus()).isEqualTo(400);                  // unknown size
        String bot = orderBody(id, 1).replace("\"lines\"", "\"website\":\"http://spam\",\"lines\"");
        assertThat(postOrder(bot).getStatus()).isEqualTo(400);                                    // honeypot
        String xss = orderBody(id, 1).replace("Meena Raman", "<script>alert(1)</script>");
        assertThat(postOrder(xss).getStatus()).isEqualTo(400);                                    // name pattern
        mvc.perform(post("/api/v1/orders").contentType(MediaType.APPLICATION_JSON).content(orderBody(id, 1)))
                .andExpect(status().isBadRequest());                                              // no Idempotency-Key
        mvc.perform(post("/api/v1/orders").header("Idempotency-Key", "not-a-uuid").contentType(MediaType.APPLICATION_JSON).content(orderBody(id, 1)))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("bad_idempotency_key"));
    }

    @Test
    void tamilNamesAreAccepted() throws Exception {
        long id = sizeId("an", 10);
        var r = postOrder(orderBody(id, 1).replace("Meena Raman", "மீனா ராமன்").replace("Madurai", "மதுரை"));
        assertThat(r.getStatus()).isEqualTo(201);
    }

    @Test
    void trackingNeedsCodeAndPhoneAndHidesPersonalData() throws Exception {
        long id = sizeId("an", 14);
        String code = read(postOrder(orderBody(id, 1, "+91 98765 43210"))).get("code").asText();
        var ok = mvc.perform(get("/api/v1/orders/track").param("code", code).param("phoneLast4", "3210"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("NEW")).andReturn().getResponse();
        assertThat(ok.getContentAsString()).doesNotContain("9876543210", "Masi", "Meena");
        mvc.perform(get("/api/v1/orders/track").param("code", code).param("phoneLast4", "0000")).andExpect(status().isNotFound());
        mvc.perform(get("/api/v1/orders/track").param("code", "SD-' OR 1=1--").param("phoneLast4", "3210")).andExpect(status().isNotFound());
    }

    @Test
    void enquiryIsSaved() throws Exception {
        String body = """
                {"name":"Kumar","business":"Kumar Pooja Stores","phone":"9443012345","city":"Salem","buyerType":"Retail shop",
                 "productSlug":"ag","heightIn":3,"quantity":300,"notes":"Before Karthigai"}""";
        mvc.perform(post("/api/v1/enquiries").contentType(MediaType.APPLICATION_JSON).content(body)).andExpect(status().isCreated());
        mvc.perform(post("/api/v1/enquiries").contentType(MediaType.APPLICATION_JSON).content(body.replace("Retail shop", "Hacker")))
                .andExpect(status().isBadRequest());
    }

    @Test
    void transportLimitsAndHeaders() throws Exception {
        String big = "{\"lines\":[" + "{\"sizeId\":1,\"quantity\":1},".repeat(2000) + "{\"sizeId\":1,\"quantity\":1}]}";
        mvc.perform(post("/api/v1/orders/preview").contentType(MediaType.APPLICATION_JSON).content(big)).andExpect(status().isPayloadTooLarge());
        mvc.perform(post("/api/v1/orders/preview").contentType(MediaType.TEXT_PLAIN).content("{}")).andExpect(status().isUnsupportedMediaType());
        mvc.perform(get("/api/v1/products"))
                .andExpect(header().string("X-Content-Type-Options", "nosniff"))
                .andExpect(header().string("X-Frame-Options", "DENY"))
                .andExpect(header().string("Content-Security-Policy", org.hamcrest.Matchers.containsString("default-src 'none'")))
                .andExpect(header().string("Referrer-Policy", "no-referrer"));
        mvc.perform(get("/api/v1/nothing-here")).andExpect(status().isUnauthorized());           // deny by default
        mvc.perform(get("/actuator/env")).andExpect(status().isUnauthorized());
    }
}
