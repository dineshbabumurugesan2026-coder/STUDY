package com.srideepam.store.catalog;

import com.srideepam.store.catalog.CatalogViews.CatalogView;
import com.srideepam.store.catalog.CatalogViews.SlabView;
import java.util.Comparator;
import java.util.List;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CatalogService {
    private final ProductRepository products;
    private final PricingSlabRepository slabs;

    CatalogService(ProductRepository products, PricingSlabRepository slabs) {
        this.products = products;
        this.slabs = slabs;
    }

    /** The whole catalogue is small and read on every visit, so it is cached for 5 minutes. */
    @Cacheable("catalog")
    @Transactional(readOnly = true)
    public CatalogView catalog() {
        var list = products.findActiveWithSizes().stream()
                .map(CatalogViews::of)
                .filter(p -> !p.sizes().isEmpty())
                .toList();
        return new CatalogView(list, slabs().stream().map(s -> new SlabView(s.minPieces(), s.discountBp(), s.label())).toList());
    }

    @Cacheable("slabs")
    @Transactional(readOnly = true)
    public List<PricingSlab> slabs() {
        return slabs.findAll().stream().sorted(Comparator.comparingInt(PricingSlab::minPieces)).toList();
    }

    @CacheEvict(cacheNames = {"catalog", "slabs"}, allEntries = true)
    public void evict() {
    }
}
