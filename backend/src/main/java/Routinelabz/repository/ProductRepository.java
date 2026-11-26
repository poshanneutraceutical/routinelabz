package Routinelabz.repository;

import Routinelabz.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    @Query("SELECT p FROM Product p ORDER BY p.featured DESC, p.createdAt DESC")
    List<Product> findAllOrdered();

    // Used by DataSeeder to update existing catalogue entries by stable product name.
    Optional<Product> findFirstByName(String name);
}
