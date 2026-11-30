package com.srideepam.store.catalog;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

interface ProductRepository extends JpaRepository<Product, Long> {
    @Query("select distinct p from Product p left join fetch p.sizes s where p.active = true order by p.popularity")
    List<Product> findActiveWithSizes();

    Optional<Product> findBySlug(String slug);
}

interface PricingSlabRepository extends JpaRepository<PricingSlab, Integer> {}
