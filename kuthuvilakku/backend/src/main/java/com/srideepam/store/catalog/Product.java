package com.srideepam.store.catalog;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "product")
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    String slug;
    String name;
    @Column(name = "name_ta") String nameTa;
    String category;
    String art;
    @Column(name = "top_style") String topStyle;
    String tone;
    String flag;
    String description;
    int popularity;
    boolean active;
    @Column(name = "created_at", insertable = false, updatable = false) Instant createdAt;
    @Column(name = "updated_at") Instant updatedAt;

    @OneToMany(mappedBy = "product", fetch = FetchType.LAZY)
    @OrderBy("heightIn ASC")
    List<ProductSize> sizes = new ArrayList<>();

    protected Product() {}

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getName() { return name; }
    public boolean isActive() { return active; }
}
