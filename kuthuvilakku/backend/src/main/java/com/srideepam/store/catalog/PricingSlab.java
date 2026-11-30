package com.srideepam.store.catalog;

import jakarta.persistence.*;

@Entity
@Table(name = "pricing_slab")
public class PricingSlab {
    @Id @Column(name = "min_pieces") int minPieces;
    @Column(name = "discount_bp") int discountBp;
    String label;

    protected PricingSlab() {}

    public PricingSlab(int minPieces, int discountBp, String label) {
        this.minPieces = minPieces;
        this.discountBp = discountBp;
        this.label = label;
    }

    public int minPieces() { return minPieces; }
    public int discountBp() { return discountBp; }
    public String label() { return label; }
}
