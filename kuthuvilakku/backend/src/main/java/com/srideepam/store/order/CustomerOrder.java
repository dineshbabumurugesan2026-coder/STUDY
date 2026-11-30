package com.srideepam.store.order;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "customer_order")
public class CustomerOrder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String code;
    @Column(name = "idempotency_key") UUID idempotencyKey;
    @Column(name = "request_hash") String requestHash;
    @Enumerated(EnumType.STRING) OrderStatus status;
    @Column(name = "buyer_type") String buyerType;
    @Column(name = "customer_name") String customerName;
    String phone;
    String city;
    String address;
    String pincode;
    String notes;
    int pieces;
    @Column(name = "weight_g") long weightG;
    @Column(name = "subtotal_paise") long subtotalPaise;
    @Column(name = "discount_paise") long discountPaise;
    @Column(name = "shipping_paise") long shippingPaise;
    @Column(name = "shipping_quoted") boolean shippingQuoted;
    @Column(name = "total_paise") long totalPaise;
    @Column(name = "client_ip_hash") String clientIpHash;
    boolean anonymised;
    @Column(name = "created_at", updatable = false) Instant createdAt;
    @Column(name = "updated_at") Instant updatedAt;
    @Version long version;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC")
    List<OrderLine> lines = new ArrayList<>();

    protected CustomerOrder() {}

    CustomerOrder(String code, UUID key, String requestHash) {
        this.code = code;
        this.idempotencyKey = key;
        this.requestHash = requestHash;
        this.status = OrderStatus.NEW;
        this.createdAt = Instant.now();
        this.updatedAt = Instant.now();
    }

    void add(OrderLine l) {
        l.order = this;
        lines.add(l);
    }
}
