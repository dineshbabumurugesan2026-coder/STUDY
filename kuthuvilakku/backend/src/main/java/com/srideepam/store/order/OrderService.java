package com.srideepam.store.order;

import com.srideepam.store.catalog.PricingService;
import com.srideepam.store.catalog.PricingService.Quote;
import com.srideepam.store.catalog.ProductSize;
import com.srideepam.store.catalog.ProductSizeRepository;
import com.srideepam.store.common.ApiException;
import com.srideepam.store.common.Codes;
import com.srideepam.store.common.Phone;
import com.srideepam.store.common.Text;
import com.srideepam.store.config.AppProperties;
import com.srideepam.store.order.OrderDtos.LineRequest;
import com.srideepam.store.order.OrderDtos.OrderRequest;
import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {
    private final OrderRepository orders;
    private final ProductSizeRepository sizes;
    private final PricingService pricing;
    private final int wholesaleMin;

    OrderService(OrderRepository orders, ProductSizeRepository sizes, PricingService pricing, AppProperties props) {
        this.orders = orders;
        this.sizes = sizes;
        this.pricing = pricing;
        this.wholesaleMin = props.pricing().wholesaleMinPieces();
    }

    public record Placed(CustomerOrder order, boolean replay) {}

    /** Same size listed twice becomes one line. */
    static SortedMap<Long, Integer> merge(List<LineRequest> lines) {
        SortedMap<Long, Integer> m = new TreeMap<>();
        for (LineRequest l : lines) m.merge(l.sizeId(), l.quantity(), Math::addExact);
        m.values().forEach(q -> {
            if (q > 5000) throw ApiException.badRequest("quantity_too_large", "At most 5000 pieces of one size per order");
        });
        return m;
    }

    @Transactional(readOnly = true)
    public Quote preview(List<LineRequest> lines) {
        SortedMap<Long, Integer> merged = merge(lines);
        Map<Long, ProductSize> found = sizes.findAllById(merged.keySet()).stream()
                .collect(Collectors.toMap(ProductSize::getId, s -> s));
        return pricing.quote(toPricingLines(merged, found));
    }

    @Transactional
    public Placed place(OrderRequest req, UUID idempotencyKey, String ipHash) {
        String phone = Phone.normalise(req.phone());
        SortedMap<Long, Integer> merged = merge(req.lines());
        String requestHash = Codes.sha256Hex(String.join("|", req.name().trim(), phone, req.city().trim(),
                req.address().trim(), req.pincode(), Objects.toString(req.notes(), ""), merged.toString()));

        // A retried request (double click, flaky network) returns the first order instead of a duplicate.
        Optional<CustomerOrder> existing = orders.findByIdempotencyKey(idempotencyKey);
        if (existing.isPresent()) {
            if (!existing.get().requestHash.equals(requestHash)) {
                throw ApiException.conflict("idempotency_mismatch", "This request key was already used for a different order");
            }
            return new Placed(existing.get(), true);
        }

        Map<Long, ProductSize> locked = sizes.lockAll(merged.keySet()).stream()
                .collect(Collectors.toMap(ProductSize::getId, s -> s));
        Quote q = pricing.quote(toPricingLines(merged, locked));

        CustomerOrder o = new CustomerOrder(Codes.orderCode(), idempotencyKey, requestHash);
        o.buyerType = q.pieces() >= wholesaleMin ? "WHOLESALE" : "RETAIL";
        o.customerName = Text.clean(req.name());
        o.phone = phone;
        o.city = Text.clean(req.city());
        o.address = Text.clean(req.address());
        o.pincode = req.pincode();
        o.notes = Text.clean(req.notes());
        o.pieces = q.pieces();
        o.weightG = q.weightG();
        o.subtotalPaise = q.subtotalPaise();
        o.discountPaise = q.discountPaise();
        o.shippingPaise = q.shippingPaise();
        o.shippingQuoted = q.shippingQuoted();
        o.totalPaise = q.totalPaise();
        o.clientIpHash = ipHash;

        for (var pl : q.lines()) {
            ProductSize s = locked.get(pl.sizeId());
            OrderLine l = new OrderLine();
            l.size = s;
            l.productName = pl.productName();
            l.heightIn = (short) pl.heightIn();
            l.weightG = pl.weightG();
            l.unitPricePaise = pl.unitPricePaise();
            l.quantity = pl.quantity();
            l.readyQuantity = s.reserve(pl.quantity());
            l.lineTotalPaise = pl.lineTotalPaise();
            o.add(l);
        }
        return new Placed(orders.saveAndFlush(o), false);
    }

    /** Lookup for the customer: needs the code and the last 4 digits of the phone used. */
    @Transactional(readOnly = true)
    public CustomerOrder track(String code, String phoneLast4) {
        CustomerOrder o = orders.findByCode(code).orElse(null);
        if (o == null || o.anonymised || !Codes.constantTimeEquals(Phone.last4(o.phone), phoneLast4)) {
            throw ApiException.notFound("Order");
        }
        return o;
    }

    @Transactional
    public CustomerOrder changeStatus(String code, OrderStatus next) {
        CustomerOrder o = orders.findByCode(code).orElseThrow(() -> ApiException.notFound("Order"));
        if (!o.status.canMoveTo(next)) {
            throw ApiException.conflict("bad_transition", "An order cannot go from " + o.status + " to " + next);
        }
        if (next == OrderStatus.CANCELLED) {
            // put back what this order took from stock
            Map<Long, ProductSize> locked = sizes.lockAll(o.lines.stream().map(l -> l.size.getId()).toList()).stream()
                    .collect(Collectors.toMap(ProductSize::getId, s -> s));
            o.lines.forEach(l -> locked.get(l.size.getId()).restock(l.readyQuantity));
        }
        o.status = next;
        o.updatedAt = Instant.now();
        return o;
    }

    private static List<PricingService.Line> toPricingLines(SortedMap<Long, Integer> merged, Map<Long, ProductSize> found) {
        List<PricingService.Line> out = new ArrayList<>();
        merged.forEach((id, qty) -> {
            ProductSize s = found.get(id);
            if (s == null || !s.isActive() || !s.getProduct().isActive()) {
                throw ApiException.badRequest("unknown_item", "One of the items is no longer sold. Refresh the page.");
            }
            out.add(new PricingService.Line(s, qty));
        });
        return out;
    }
}
