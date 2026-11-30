package com.srideepam.store.security;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import java.time.Duration;

/**
 * In-memory token bucket per key (usually the client IP). One app instance is enough for the
 * expected load; if you ever run several, move this to Redis or put limits in the proxy.
 * Idle keys are evicted, so memory stays bounded even under a flood of new IPs.
 */
public class RateLimiter {
    private final int capacity;
    private final double refillPerNano;
    private final Cache<String, Bucket> buckets;

    public RateLimiter(int capacity, Duration window) {
        this.capacity = capacity;
        this.refillPerNano = capacity / (double) window.toNanos();
        this.buckets = Caffeine.newBuilder()
                .maximumSize(100_000)
                .expireAfterAccess(window.multipliedBy(2))
                .build();
    }

    /** @return seconds to wait, or 0 if the call is allowed. */
    public long tryAcquire(String key) {
        Bucket b = buckets.get(key, k -> new Bucket(capacity, System.nanoTime()));
        synchronized (b) {
            long now = System.nanoTime();
            b.tokens = Math.min(capacity, b.tokens + (now - b.last) * refillPerNano);
            b.last = now;
            if (b.tokens >= 1) {
                b.tokens -= 1;
                return 0;
            }
            return Math.max(1, (long) Math.ceil((1 - b.tokens) / refillPerNano / 1_000_000_000d));
        }
    }

    private static final class Bucket {
        double tokens;
        long last;
        Bucket(double tokens, long last) { this.tokens = tokens; this.last = last; }
    }
}
