package com.srideepam.store.order;

import com.srideepam.store.catalog.ProductSize;
import jakarta.persistence.*;

@Entity
@Table(name = "order_line")
public class OrderLine {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "order_id") CustomerOrder order;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "size_id") ProductSize size;
    @Column(name = "product_name") String productName;
    @Column(name = "height_in") short heightIn;
    @Column(name = "weight_g") int weightG;
    @Column(name = "unit_price_paise") long unitPricePaise;
    int quantity;
    @Column(name = "ready_quantity") int readyQuantity;
    @Column(name = "line_total_paise") long lineTotalPaise;

    protected OrderLine() {}
}
