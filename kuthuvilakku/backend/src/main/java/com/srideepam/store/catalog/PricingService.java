package com.srideepam.store.catalog;

import com.srideepam.store.config.AppProperties;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * The only place prices are worked out. The browser's numbers are never trusted:
 * every order is priced again here from the database.
 */
@Service
public class PricingService {
    private final CatalogService catalog;
    private final AppProperties.Pricing cfg;

    public PricingService(CatalogService catalog, AppProperties props) {
        this.catalog = catalog;
        this.cfg = props.pricing();
    }

    public record Line(ProductSize size, int quantity) {}

    public record PricedLine(long sizeId, String productName, int heightIn, int weightG,
                             long unitPricePaise, int quantity, long lineTotalPaise) {}

    public record Quote(List<PricedLine> lines, int pieces, long weightG, long subtotalPaise,
                        int discountBp, String slabLabel, long discountPaise, long shippingPaise,
                        boolean shippingQuoted, long totalPaise, Integer piecesToNextSlab, Integer nextSlabDiscountBp) {}

    public Quote quote(List<Line> lines) {
        int pieces = 0;
        long weight = 0, subtotal = 0;
        List<PricedLine> priced = new java.util.ArrayList<>();
        for (Line l : lines) {
            ProductSize s = l.size();
            long lineTotal = Math.multiplyExact(s.getPricePaise(), (long) l.quantity());
            pieces = Math.addExact(pieces, l.quantity());
            weight += (long) s.getWeightG() * l.quantity();
            subtotal = Math.addExact(subtotal, lineTotal);
            priced.add(new PricedLine(s.getId(), s.getProduct().getName(), s.getHeightIn(), s.getWeightG(),
                    s.getPricePaise(), l.quantity(), lineTotal));
        }
        List<PricingSlab> slabs = catalog.slabs();
        PricingSlab slab = slabs.get(0);
        PricingSlab next = null;
        for (PricingSlab sl : slabs) {
            if (pieces >= sl.minPieces()) slab = sl;
            else if (next == null && sl.discountBp() > slab.discountBp()) next = sl;
        }
        long discount = (subtotal * slab.discountBp() + 5_000) / 10_000; // rounded to the nearest paisa
        long afterDiscount = subtotal - discount;
        boolean wholesale = pieces >= cfg.wholesaleMinPieces();
        long shipping = wholesale || afterDiscount >= cfg.freeShippingAbovePaise() ? 0 : cfg.shippingFeePaise();
        return new Quote(priced, pieces, weight, subtotal, slab.discountBp(), slab.label(), discount, shipping,
                !wholesale, afterDiscount + shipping,
                next == null ? null : next.minPieces() - pieces, next == null ? null : next.discountBp());
    }
}
