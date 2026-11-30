package com.srideepam.store.catalog;

import jakarta.persistence.*;

@Entity
@Table(name = "product_size")
public class ProductSize {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "product_id") Product product;
    @Column(name = "height_in") short heightIn;
    @Column(name = "weight_g") int weightG;
    @Column(name = "price_paise") long pricePaise;
    int stock;
    boolean active;
    @Version long version;

    protected ProductSize() {}

    public Long getId() { return id; }
    public Product getProduct() { return product; }
    public int getHeightIn() { return heightIn; }
    public int getWeightG() { return weightG; }
    public long getPricePaise() { return pricePaise; }
    public int getStock() { return stock; }
    public boolean isActive() { return active; }

    /** Takes what stock there is, up to qty. Returns how many came from stock; the rest is made to order. */
    public int reserve(int qty) {
        int taken = Math.min(stock, qty);
        stock -= taken;
        return taken;
    }

    public void restock(int qty) {
        stock += qty;
    }
}
