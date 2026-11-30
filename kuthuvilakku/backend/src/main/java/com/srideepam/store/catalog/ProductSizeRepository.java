package com.srideepam.store.catalog;

import jakarta.persistence.LockModeType;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;

public interface ProductSizeRepository extends JpaRepository<ProductSize, Long> {
    /**
     * Locks only the size rows, always in id order, so two orders for the same sizes cannot deadlock or oversell.
     * No join here: a joined product row would be locked too, and many sizes share one product.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from ProductSize s where s.id in :ids order by s.id")
    List<ProductSize> lockAll(Collection<Long> ids);
}
