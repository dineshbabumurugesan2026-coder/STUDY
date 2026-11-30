package com.srideepam.store.enquiry;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "enquiry")
class Enquiry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String name;
    String business;
    String phone;
    String city;
    @Column(name = "buyer_type") String buyerType;
    @Column(name = "product_slug") String productSlug;
    @Column(name = "height_in") Short heightIn;
    int quantity;
    String notes;
    String status = "NEW";
    @Column(name = "client_ip_hash") String clientIpHash;
    boolean anonymised;
    @Column(name = "created_at", updatable = false) Instant createdAt = Instant.now();
}
