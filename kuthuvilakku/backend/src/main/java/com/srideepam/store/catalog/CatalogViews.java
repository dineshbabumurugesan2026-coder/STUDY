package com.srideepam.store.catalog;

import java.util.List;

public final class CatalogViews {
    private CatalogViews() {}

    public record SizeView(long id, int heightIn, int weightG, long pricePaise, boolean inStock) {}

    public record ProductView(String slug, String name, String nameTa, String category, String art,
                              String top, String tone, String flag, String description, int popularity,
                              List<SizeView> sizes) {}

    public record SlabView(int minPieces, int discountBp, String label) {}

    public record CatalogView(List<ProductView> products, List<SlabView> slabs) {}

    static ProductView of(Product p) {
        return new ProductView(p.slug, p.name, p.nameTa, p.category, p.art, p.topStyle, p.tone, p.flag,
                p.description, p.popularity,
                p.sizes.stream().filter(s -> s.active)
                        .map(s -> new SizeView(s.id, s.heightIn, s.weightG, s.pricePaise, s.stock > 0)).toList());
    }
}
