package com.srideepam.store.enquiry;

import com.srideepam.store.audit.AuditService;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.common.ClientIp;
import com.srideepam.store.common.Phone;
import com.srideepam.store.common.Text;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.security.Principal;
import java.time.Instant;
import java.util.List;
import java.util.Set;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
class EnquiryController {
    interface EnquiryRepository extends JpaRepository<Enquiry, Long> {}

    static final Set<String> BUYER_TYPES = Set.of("Retail shop", "Distributor", "Temple / Trust", "Corporate gifting", "Exporter", "Other");
    static final Set<String> STATUSES = Set.of("NEW", "CONTACTED", "QUOTED", "WON", "LOST");

    record EnquiryRequest(
            @NotBlank @Size(min = 2, max = 80) @Pattern(regexp = Text.NAME_REGEX, message = "Use letters only") String name,
            @Size(max = 120) String business,
            @NotBlank @Size(max = 20) String phone,
            @NotBlank @Size(min = 2, max = 60) @Pattern(regexp = Text.NAME_REGEX, message = "Use letters only") String city,
            @NotBlank String buyerType,
            @Pattern(regexp = "^[a-z0-9-]{1,40}$") String productSlug,
            @Min(1) @Max(120) Short heightIn,
            @Min(1) @Max(100_000) int quantity,
            @Size(max = 500) String notes,
            @Size(max = 0, message = "Leave this empty") String website) {}  // honeypot

    record Ack(boolean received) {}

    record AdminView(long id, String name, String business, String phone, String city, String buyerType,
                     String productSlug, Short heightIn, int quantity, String notes, String status, Instant createdAt) {}

    record StatusChange(@NotBlank String status) {}

    private final EnquiryRepository repo;
    private final ClientIp ip;
    private final AuditService audit;

    EnquiryController(EnquiryRepository repo, ClientIp ip, AuditService audit) {
        this.repo = repo;
        this.ip = ip;
        this.audit = audit;
    }

    @PostMapping("/api/v1/enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    Ack create(@Valid @RequestBody EnquiryRequest body, HttpServletRequest req) {
        if (!BUYER_TYPES.contains(body.buyerType())) throw ApiException.badRequest("bad_buyer_type", "Pick one of the listed buyer types");
        Enquiry e = new Enquiry();
        e.name = Text.clean(body.name());
        e.business = Text.clean(body.business());
        e.phone = Phone.normalise(body.phone());
        e.city = Text.clean(body.city());
        e.buyerType = body.buyerType();
        e.productSlug = body.productSlug();
        e.heightIn = body.heightIn();
        e.quantity = body.quantity();
        e.notes = Text.clean(body.notes());
        e.clientIpHash = ip.hash(req);
        repo.save(e);
        return new Ack(true);
    }

    @GetMapping("/api/v1/admin/enquiries")
    @Transactional(readOnly = true)
    List<AdminView> list(@RequestParam(defaultValue = "0") int page) {
        if (page < 0) throw ApiException.badRequest("bad_page", "page must be 0 or more");
        return repo.findAll(PageRequest.of(page, 50, Sort.by(Sort.Direction.DESC, "id"))).map(e ->
                new AdminView(e.id, e.name, e.business, e.phone, e.city, e.buyerType, e.productSlug, e.heightIn,
                        e.quantity, e.notes, e.status, e.createdAt)).toList();
    }

    @PatchMapping("/api/v1/admin/enquiries/{id}/status")
    @Transactional
    Ack status(@PathVariable long id, @Valid @RequestBody StatusChange body, Principal who, HttpServletRequest req) {
        if (!STATUSES.contains(body.status())) throw ApiException.badRequest("bad_status", "Unknown status");
        Enquiry e = repo.findById(id).orElseThrow(() -> ApiException.notFound("Enquiry"));
        e.status = body.status();
        audit.record(who.getName(), "ENQUIRY_STATUS", "enquiry/" + id, "-> " + body.status(), ip.hash(req));
        return new Ack(true);
    }
}
