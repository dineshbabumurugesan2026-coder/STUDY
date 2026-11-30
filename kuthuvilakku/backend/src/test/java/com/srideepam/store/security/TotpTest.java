package com.srideepam.store.security;

import static org.assertj.core.api.Assertions.assertThat;

import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.Test;

class TotpTest {
    // RFC 6238 appendix B, SHA-1 secret "12345678901234567890"
    private static final String SECRET = Totp.base32("12345678901234567890".getBytes(StandardCharsets.US_ASCII));

    @Test
    void matchesRfcVectors() {
        assertThat(SECRET).isEqualTo("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ");
        assertThat(Totp.code(SECRET, Totp.currentStep(59))).isEqualTo("287082");
        assertThat(Totp.code(SECRET, Totp.currentStep(1111111109))).isEqualTo("081804");
        assertThat(Totp.code(SECRET, Totp.currentStep(2000000000))).isEqualTo("279037");
    }

    @Test
    void acceptsOneStepOfDriftOnly() {
        long now = 1_700_000_000L;
        String prev = Totp.code(SECRET, Totp.currentStep(now) - 1);
        String old = Totp.code(SECRET, Totp.currentStep(now) - 3);
        assertThat(Totp.verify(SECRET, prev, now)).isEqualTo(Totp.currentStep(now) - 1);
        assertThat(Totp.verify(SECRET, old, now)).isEqualTo(-1);
        assertThat(Totp.verify(SECRET, "12a456", now)).isEqualTo(-1);
    }

    @Test
    void base32RoundTrips() {
        String s = Totp.newSecret();
        assertThat(Totp.base32(Totp.unbase32(s))).isEqualTo(s);
    }
}
