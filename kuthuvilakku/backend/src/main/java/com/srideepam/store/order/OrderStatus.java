package com.srideepam.store.order;

import java.util.Set;

public enum OrderStatus {
    NEW, CONFIRMED, PAID, DISPATCHED, DELIVERED, CANCELLED;

    /** Allowed moves. An order can go forward, or be cancelled until it is dispatched. */
    public boolean canMoveTo(OrderStatus next) {
        return switch (this) {
            case NEW -> Set.of(CONFIRMED, PAID, CANCELLED).contains(next);
            case CONFIRMED -> Set.of(PAID, DISPATCHED, CANCELLED).contains(next);
            case PAID -> Set.of(DISPATCHED, CANCELLED).contains(next);
            case DISPATCHED -> next == DELIVERED;
            case DELIVERED, CANCELLED -> false;
        };
    }
}
