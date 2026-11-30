package com.srideepam.store.security;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Duration;
import org.junit.jupiter.api.Test;

class RateLimiterTest {
    @Test
    void allowsBurstThenBlocksPerKey() {
        RateLimiter rl = new RateLimiter(3, Duration.ofMinutes(10));
        assertThat(rl.tryAcquire("a")).isZero();
        assertThat(rl.tryAcquire("a")).isZero();
        assertThat(rl.tryAcquire("a")).isZero();
        assertThat(rl.tryAcquire("a")).isPositive();   // 4th within the window
        assertThat(rl.tryAcquire("b")).isZero();       // other IPs are unaffected
    }
}
