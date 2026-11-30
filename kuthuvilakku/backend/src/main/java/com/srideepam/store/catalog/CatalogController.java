package com.srideepam.store.catalog;

import com.srideepam.store.catalog.CatalogViews.CatalogView;
import com.srideepam.store.catalog.CatalogViews.ProductView;
import com.srideepam.store.common.ApiException;
import java.time.Duration;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/products")
class CatalogController {
    private final CatalogService catalog;

    CatalogController(CatalogService catalog) {
        this.catalog = catalog;
    }

    @GetMapping
    ResponseEntity<CatalogView> all() {
        // public + 60s lets the browser and any CDN in front absorb most of the read traffic
        return ResponseEntity.ok().cacheControl(CacheControl.maxAge(Duration.ofSeconds(60)).cachePublic()).body(catalog.catalog());
    }

    @GetMapping("/{slug}")
    ResponseEntity<ProductView> one(@PathVariable String slug) {
        if (!slug.matches("[a-z0-9-]{1,40}")) throw ApiException.notFound("Product");
        ProductView p = catalog.catalog().products().stream().filter(x -> x.slug().equals(slug)).findFirst()
                .orElseThrow(() -> ApiException.notFound("Product"));
        return ResponseEntity.ok().cacheControl(CacheControl.maxAge(Duration.ofSeconds(60)).cachePublic()).body(p);
    }
}
