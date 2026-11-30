package com.srideepam.store.order;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

interface OrderRepository extends JpaRepository<CustomerOrder, Long> {
    @EntityGraph(attributePaths = "lines")
    Optional<CustomerOrder> findByCode(String code);

    @EntityGraph(attributePaths = "lines")
    Optional<CustomerOrder> findByIdempotencyKey(UUID key);

    Page<CustomerOrder> findByStatus(OrderStatus status, Pageable page);
}
