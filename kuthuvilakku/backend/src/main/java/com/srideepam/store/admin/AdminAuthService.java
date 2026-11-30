package com.srideepam.store.admin;

import com.srideepam.store.audit.AuditService;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.security.DataCipher;
import com.srideepam.store.security.Totp;
import java.time.Duration;
import java.time.Instant;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class AdminAuthService {
    interface AdminUserRepository extends JpaRepository<AdminUser, Long> {
        Optional<AdminUser> findByUsername(String username);
    }

    static final int MAX_FAILURES = 5;
    static final Duration LOCK_FOR = Duration.ofMinutes(15);
    static final int MIN_PASSWORD = 14;
    private static final ApiException WRONG = new ApiException(HttpStatus.UNAUTHORIZED, "bad_credentials",
            "Wrong username, password or code");

    private final AdminUserRepository users;
    private final PasswordEncoder encoder;
    private final DataCipher cipher;
    private final AuditService audit;
    private final String dummyHash;

    AdminAuthService(AdminUserRepository users, PasswordEncoder encoder, DataCipher cipher, AuditService audit) {
        this.users = users;
        this.encoder = encoder;
        this.cipher = cipher;
        this.audit = audit;
        this.dummyHash = encoder.encode("timing-equaliser-not-a-password");
    }

    /**
     * Same error and roughly the same time whether the username exists or not, so usernames cannot be probed.
     * Five failures lock the account for 15 minutes (on top of the per-IP rate limit).
     */
    @Transactional(noRollbackFor = ApiException.class)
    public String login(String username, String password, String code, String ipHash) {
        AdminUser u = users.findByUsername(username).orElse(null);
        if (u == null) {
            encoder.matches(password, dummyHash);
            audit.record(username.length() > 40 ? username.substring(0, 40) : username, "LOGIN_FAIL", null, "unknown user", ipHash);
            throw WRONG;
        }
        Instant now = Instant.now();
        if (u.lockedUntil != null && u.lockedUntil.isAfter(now)) {
            encoder.matches(password, dummyHash);
            audit.record(u.username, "LOGIN_LOCKED", null, null, ipHash);
            throw WRONG;
        }
        boolean ok = encoder.matches(password, u.passwordHash);
        long step = -1;
        if (ok && u.totpEnabled) {
            step = Totp.verify(cipher.decrypt(u.totpSecretEnc), code, now.getEpochSecond());
            ok = step > u.totpLastStep; // a code cannot be used twice
        }
        if (!ok) {
            u.failedAttempts++;
            if (u.failedAttempts >= MAX_FAILURES) {
                u.lockedUntil = now.plus(LOCK_FOR);
                u.failedAttempts = 0;
                audit.record(u.username, "ACCOUNT_LOCKED", null, "15 minutes", ipHash);
            } else {
                audit.record(u.username, "LOGIN_FAIL", null, null, ipHash);
            }
            throw WRONG;
        }
        if (step > 0) u.totpLastStep = step;
        u.failedAttempts = 0;
        u.lockedUntil = null;
        u.lastLoginAt = now;
        if (encoder.upgradeEncoding(u.passwordHash)) u.passwordHash = encoder.encode(password);
        audit.record(u.username, "LOGIN_OK", null, u.totpEnabled ? "with 2FA" : "WITHOUT 2FA", ipHash);
        return u.username;
    }

    @Transactional(readOnly = true)
    public boolean totpEnabled(String username) {
        return users.findByUsername(username).map(u -> u.totpEnabled).orElse(false);
    }

    /** Step 1 of turning on 2FA: a new secret, saved but not active until a code from it is confirmed. */
    @Transactional
    public String startTotp(String username) {
        AdminUser u = users.findByUsername(username).orElseThrow();
        if (u.totpEnabled) throw ApiException.conflict("totp_on", "Two-factor login is already on");
        String secret = Totp.newSecret();
        u.totpSecretEnc = cipher.encrypt(secret);
        return Totp.otpauthUri("SriDeepam", username, secret);
    }

    @Transactional
    public void confirmTotp(String username, String code, String ipHash) {
        AdminUser u = users.findByUsername(username).orElseThrow();
        if (u.totpEnabled || u.totpSecretEnc == null) throw ApiException.conflict("totp_state", "Start two-factor setup first");
        long step = Totp.verify(cipher.decrypt(u.totpSecretEnc), code, Instant.now().getEpochSecond());
        if (step < 0) throw ApiException.badRequest("bad_code", "That code did not match. Check the phone's clock and try again.");
        u.totpEnabled = true;
        u.totpLastStep = step;
        audit.record(username, "TOTP_ON", null, null, ipHash);
    }

    @Transactional
    public void changePassword(String username, String current, String next, String ipHash) {
        AdminUser u = users.findByUsername(username).orElseThrow();
        if (!encoder.matches(current, u.passwordHash)) throw WRONG;
        checkStrength(next, username);
        u.passwordHash = encoder.encode(next);
        audit.record(username, "PASSWORD_CHANGED", null, null, ipHash);
    }

    static void checkStrength(String pw, String username) {
        if (pw == null || pw.length() < MIN_PASSWORD || pw.length() > 128) {
            throw ApiException.badRequest("weak_password", "Use at least 14 characters (a short sentence works well)");
        }
        if (pw.toLowerCase().contains(username.toLowerCase())) {
            throw ApiException.badRequest("weak_password", "The password must not contain the username");
        }
    }

    @Transactional
    public boolean bootstrap(String username, String password) {
        if (users.count() > 0) return false;
        checkStrength(password, username);
        AdminUser u = new AdminUser();
        u.username = username;
        u.passwordHash = encoder.encode(password);
        users.save(u);
        audit.record(username, "ADMIN_CREATED", null, "bootstrap", null);
        return true;
    }

    @Transactional(readOnly = true)
    public long count() {
        return users.count();
    }
}
