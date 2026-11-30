package com.srideepam.store.security;

import com.srideepam.store.config.AppProperties;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/** AES-256-GCM for small secrets at rest (the admin TOTP seed). Key comes from APP_DATA_KEY. */
@Component
public class DataCipher {
    private static final Logger log = LoggerFactory.getLogger(DataCipher.class);
    private final SecretKeySpec key;
    private final SecureRandom random = new SecureRandom();

    public DataCipher(AppProperties props) {
        byte[] raw;
        if (props.dataKey() == null || props.dataKey().isBlank()) {
            log.warn("APP_DATA_KEY is not set. Using a temporary key: two-factor setups will not survive a restart.");
            raw = new byte[32];
            random.nextBytes(raw);
        } else {
            raw = Base64.getDecoder().decode(props.dataKey().trim());
            if (raw.length != 32) throw new IllegalStateException("APP_DATA_KEY must be 32 bytes, base64 encoded");
        }
        this.key = new SecretKeySpec(raw, "AES");
    }

    public String encrypt(String plain) {
        try {
            byte[] iv = new byte[12];
            random.nextBytes(iv);
            Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.ENCRYPT_MODE, key, new GCMParameterSpec(128, iv));
            byte[] ct = c.doFinal(plain.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(ByteBuffer.allocate(12 + ct.length).put(iv).put(ct).array());
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException("encrypt failed", e);
        }
    }

    public String decrypt(String encoded) {
        try {
            byte[] all = Base64.getDecoder().decode(encoded);
            Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
            c.init(Cipher.DECRYPT_MODE, key, new GCMParameterSpec(128, all, 0, 12));
            return new String(c.doFinal(all, 12, all.length - 12), StandardCharsets.UTF_8);
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException("decrypt failed", e);
        }
    }
}
