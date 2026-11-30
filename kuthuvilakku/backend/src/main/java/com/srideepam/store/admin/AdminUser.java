package com.srideepam.store.admin;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "admin_user")
class AdminUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String username;
    @Column(name = "password_hash") String passwordHash;
    @Column(name = "totp_secret_enc") String totpSecretEnc;
    @Column(name = "totp_enabled") boolean totpEnabled;
    @Column(name = "totp_last_step") long totpLastStep;
    @Column(name = "failed_attempts") int failedAttempts;
    @Column(name = "locked_until") Instant lockedUntil;
    @Column(name = "last_login_at") Instant lastLoginAt;
    @Column(name = "created_at", updatable = false) Instant createdAt = Instant.now();
}
