package com.srideepam.store.audit;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "audit_log")
public class AuditLog {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String actor;
    String action;
    String target;
    String detail;
    @Column(name = "client_ip_hash") String clientIpHash;
    @Column(name = "created_at", insertable = false, updatable = false) Instant createdAt;

    protected AuditLog() {}

    AuditLog(String actor, String action, String target, String detail, String ipHash) {
        this.actor = actor;
        this.action = action;
        this.target = target;
        this.detail = detail == null ? null : detail.substring(0, Math.min(500, detail.length()));
        this.clientIpHash = ipHash;
    }

    public record View(String actor, String action, String target, String detail, Instant at) {}

    View view() { return new View(actor, action, target, detail, createdAt); }
}
