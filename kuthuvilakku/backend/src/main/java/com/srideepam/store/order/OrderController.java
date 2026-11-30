package com.srideepam.store.order;

import com.srideepam.store.catalog.PricingService.Quote;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.common.ClientIp;
import com.srideepam.store.order.OrderDtos.OrderRequest;
import com.srideepam.store.order.OrderDtos.OrderView;
import com.srideepam.store.order.OrderDtos.PreviewRequest;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/orders")
class OrderController {
    private final OrderService service;
    private final ClientIp ip;

    OrderController(OrderService service, ClientIp ip) {
        this.service = service;
        this.ip = ip;
    }

    /** Prices a cart without saving anything. The page uses this to show trusted totals. */
    @PostMapping("/preview")
    Quote preview(@Valid @RequestBody PreviewRequest body) {
        return service.preview(body.lines());
    }

    @PostMapping
    ResponseEntity<OrderView> place(@RequestHeader("Idempotency-Key") String key,
                                    @Valid @RequestBody OrderRequest body, HttpServletRequest req) {
        UUID uuid;
        try {
            uuid = UUID.fromString(key);
        } catch (IllegalArgumentException e) {
            throw ApiException.badRequest("bad_idempotency_key", "Idempotency-Key must be a UUID");
        }
        var placed = service.place(body, uuid, ip.hash(req));
        return ResponseEntity.status(placed.replay() ? HttpStatus.OK : HttpStatus.CREATED).body(OrderDtos.view(placed.order()));
    }

    @GetMapping("/track")
    OrderView track(@RequestParam String code, @RequestParam String phoneLast4) {
        if (!code.matches("SD-[0-9A-Z]{10}") || !phoneLast4.matches("\\d{4}")) throw ApiException.notFound("Order");
        return OrderDtos.view(service.track(code, phoneLast4));
    }
}
