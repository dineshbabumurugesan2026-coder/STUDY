package com.srideepam.store.catalog;

import com.srideepam.store.audit.AuditService;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.common.ClientIp;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.security.Principal;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/sizes")
class CatalogAdminController {
    private final ProductSizeRepository sizes;
    private final CatalogService catalog;
    private final AuditService audit;
    private final ClientIp ip;

    CatalogAdminController(ProductSizeRepository sizes, CatalogService catalog, AuditService audit, ClientIp ip) {
        this.sizes = sizes;
        this.catalog = catalog;
        this.audit = audit;
        this.ip = ip;
    }

    record AdminSizeView(long id, String product, int heightIn, int weightG, long pricePaise, int stock, boolean active, long version) {}

    record SizeUpdate(@NotNull @Min(100) @Max(100_000_000) Long pricePaise,
                      @NotNull @Min(0) @Max(100_000) Integer stock,
                      @NotNull Boolean active,
                      @NotNull Long version) {}

    @GetMapping
    @Transactional(readOnly = true)
    List<AdminSizeView> list() {
        return sizes.findAll().stream()
                .sorted(java.util.Comparator.comparing((ProductSize s) -> s.product.popularity).thenComparing(s -> s.heightIn))
                .map(CatalogAdminController::view).toList();
    }

    /** Version must match what the admin last saw, so two people editing at once cannot overwrite each other. */
    @PutMapping("/{id}")
    @Transactional
    AdminSizeView update(@PathVariable long id, @Valid @RequestBody SizeUpdate body, Principal who, HttpServletRequest req) {
        ProductSize s = sizes.findById(id).orElseThrow(() -> ApiException.notFound("Size"));
        if (s.version != body.version()) throw ApiException.conflict("stale", "This item was changed by someone else. Reload and try again.");
        String before = "price=" + s.pricePaise + " stock=" + s.stock + " active=" + s.active;
        s.pricePaise = body.pricePaise();
        s.stock = body.stock();
        s.active = body.active();
        sizes.saveAndFlush(s);
        catalog.evict();
        audit.record(who.getName(), "SIZE_UPDATE", s.product.slug + "/" + s.heightIn,
                before + " -> price=" + s.pricePaise + " stock=" + s.stock + " active=" + s.active, ip.hash(req));
        return view(s);
    }

    private static AdminSizeView view(ProductSize s) {
        return new AdminSizeView(s.id, s.product.name, s.heightIn, s.weightG, s.pricePaise, s.stock, s.active, s.version);
    }
}
