package com.srideepam.store.config;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("app")
public record AppProperties(
        List<String> corsOrigins,
        String ipPepper,
        String dataKey,
        Admin admin,
        Pricing pricing,
        Retention retention,
        RateLimits rateLimits) {

    public record Admin(String username, String initialPassword) {}

    public record Pricing(long freeShippingAbovePaise, long shippingFeePaise, int wholesaleMinPieces) {}

    public record Retention(int orderDays, int enquiryDays) {}

    public record RateLimits(int generalPerMinute, int ordersPer10min, int enquiriesPer10min,
                             int trackPer10min, int loginPer15min) {}
}
