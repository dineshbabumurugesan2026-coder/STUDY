package com.srideepam.store.order;

import com.srideepam.store.common.Text;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.List;

public final class OrderDtos {
    private OrderDtos() {}

    public record LineRequest(
            @NotNull @Positive Long sizeId,
            @Min(1) @Max(5000) int quantity) {}

    public record PreviewRequest(
            @NotEmpty @Size(max = 30) List<@Valid @NotNull LineRequest> lines) {}

    public record OrderRequest(
            @NotBlank @Size(min = 2, max = 80) @Pattern(regexp = Text.NAME_REGEX, message = "Use letters only") String name,
            @NotBlank @Size(max = 20) String phone,
            @NotBlank @Size(min = 2, max = 60) @Pattern(regexp = Text.NAME_REGEX, message = "Use letters only") String city,
            @NotBlank @Size(min = 10, max = 300) String address,
            @NotBlank @Pattern(regexp = "^[1-9]\\d{5}$", message = "Pincode is 6 digits") String pincode,
            @Size(max = 500) String notes,
            @NotEmpty @Size(max = 30) List<@Valid @NotNull LineRequest> lines,
            @Size(max = 0, message = "Leave this empty") String website) {}   // honeypot: real people never see it

    public record LineView(String product, int heightIn, int weightG, long unitPricePaise, int quantity,
                           int readyQuantity, long lineTotalPaise) {}

    public record OrderView(String code, String status, String buyerType, int pieces, long weightG,
                            long subtotalPaise, long discountPaise, long shippingPaise, boolean shippingQuoted,
                            long totalPaise, Instant createdAt, List<LineView> lines) {}

    public record AdminOrderView(String code, String status, String buyerType, String name, String phone,
                                 String city, String address, String pincode, String notes, int pieces, long weightG,
                                 long totalPaise, boolean shippingQuoted, Instant createdAt, Instant updatedAt,
                                 List<LineView> lines) {}

    public record StatusChange(@NotNull OrderStatus status) {}

    static List<LineView> lines(CustomerOrder o) {
        return o.lines.stream().map(l -> new LineView(l.productName, l.heightIn, l.weightG, l.unitPricePaise,
                l.quantity, l.readyQuantity, l.lineTotalPaise)).toList();
    }

    static OrderView view(CustomerOrder o) {
        return new OrderView(o.code, o.status.name(), o.buyerType, o.pieces, o.weightG, o.subtotalPaise,
                o.discountPaise, o.shippingPaise, o.shippingQuoted, o.totalPaise, o.createdAt, lines(o));
    }

    static AdminOrderView adminView(CustomerOrder o) {
        return new AdminOrderView(o.code, o.status.name(), o.buyerType, o.customerName, o.phone, o.city, o.address,
                o.pincode, o.notes, o.pieces, o.weightG, o.totalPaise, o.shippingQuoted, o.createdAt, o.updatedAt, lines(o));
    }
}
