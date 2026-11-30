package com.srideepam.store.order;

import com.srideepam.store.audit.AuditService;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.common.ClientIp;
import com.srideepam.store.order.OrderDtos.AdminOrderView;
import com.srideepam.store.order.OrderDtos.StatusChange;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.security.Principal;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/orders")
class OrderAdminController {
    private final OrderRepository orders;
    private final OrderService service;
    private final AuditService audit;
    private final ClientIp ip;

    OrderAdminController(OrderRepository orders, OrderService service, AuditService audit, ClientIp ip) {
        this.orders = orders;
        this.service = service;
        this.audit = audit;
        this.ip = ip;
    }

    record PageView(java.util.List<AdminOrderView> items, int page, int pages, long total) {}

    @GetMapping
    @Transactional(readOnly = true)
    PageView list(@RequestParam(required = false) OrderStatus status,
                  @RequestParam(defaultValue = "0") int page,
                  @RequestParam(defaultValue = "25") int size) {
        if (page < 0 || size < 1 || size > 100) throw ApiException.badRequest("bad_page", "page >= 0, size 1 to 100");
        var pr = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<CustomerOrder> p = status == null ? orders.findAll(pr) : orders.findByStatus(status, pr);
        return new PageView(p.map(OrderDtos::adminView).toList(), page, p.getTotalPages(), p.getTotalElements());
    }

    @PatchMapping("/{code}/status")
    AdminOrderView status(@PathVariable String code, @Valid @RequestBody StatusChange body, Principal who, HttpServletRequest req) {
        if (!code.matches("SD-[0-9A-Z]{10}")) throw ApiException.notFound("Order");
        CustomerOrder o = service.changeStatus(code, body.status());
        audit.record(who.getName(), "ORDER_STATUS", code, "-> " + body.status(), ip.hash(req));
        return OrderDtos.adminView(o);
    }
}
