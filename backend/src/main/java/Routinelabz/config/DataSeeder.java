
package Routinelabz.config;

import Routinelabz.entity.Product;
import Routinelabz.repository.ProductRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Configuration
@Slf4j
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository repo) {
        return args -> {
            Map<String, Product> existingByName = new HashMap<>();

            for (Product existing : repo.findAll()) {
                existingByName.putIfAbsent(existing.getName(), existing);
            }

            List<Product> catalogue = List.of(
                    product(
                            "Mass Gainer - Chocolate",
                            "Mass Gainer",
                            "CHOCOLATE",
                            "4700.00",
                            "Mass Gainer chocolate flavour. 63g carbohydrates, 1200mg creatine monohydrate and 20g protein per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Mass Gainer - Kulfi",
                            "Mass Gainer",
                            "KULFI",
                            "4700.00",
                            "Mass Gainer kulfi flavour. 63g carbohydrates, 1200mg creatine monohydrate and 20g protein per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Lean Mass Gainer - Chocolate",
                            "Lean Mass Gainer",
                            "CHOCOLATE",
                            "5100.00",
                            "Lean Mass Gainer chocolate flavour. 50g protein, 3g healthy fats and 75g carbohydrates per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Lean Mass Gainer - Kulfi",
                            "Lean Mass Gainer",
                            "KULFI",
                            "5100.00",
                            "Lean Mass Gainer kulfi flavour. 50g protein, 3g healthy fats and 75g carbohydrates per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Essential Whey - Chocolate",
                            "Essential Whey",
                            "CHOCOLATE",
                            "7900.00",
                            "Essential Whey chocolate flavour. 24g protein, 8.5g EAA and 2.0g BCAA per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Essential Whey - Kulfi",
                            "Essential Whey",
                            "KULFI",
                            "7900.00",
                            "Essential Whey kulfi flavour. 24g protein, 8.5g EAA and 2.0g BCAA per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Whey Protein - Chocolate",
                            "Whey Protein",
                            "CHOCOLATE",
                            "8600.00",
                            "Whey Protein chocolate flavour. 24g protein, 3g carbohydrates, 11.31g EAA and 0g added sugar per serving, as shown on the supplied pack artwork."
                    ),
                    product(
                            "Whey Protein - Kulfi",
                            "Whey Protein",
                            "KULFI",
                            "8600.00",
                            "Whey Protein kulfi flavour. 24g protein, 3g carbohydrates, 11.31g EAA and 0g added sugar per serving, as shown on the supplied pack artwork."
                    )
            );

            for (Product seed : catalogue) {
                Product target = existingByName.get(seed.getName());

                if (target == null) {
                    target = seed;
                } else {
                    target.setCategory(seed.getCategory());
                    target.setBadge(seed.getBadge());
                    target.setPrice(seed.getPrice());
                    target.setDescription(seed.getDescription());
                    target.setFeatured(true);
                    target.setInStock(true);
                }

                repo.save(target);
            }

            log.info(
                    "Routine Labz catalogue synchronized: {} canonical variants.",
                    catalogue.size()
            );
        };
    }

    private Product product(
            String name,
            String category,
            String flavour,
            String price,
            String description
    ) {
        return Product.builder()
                .name(name)
                .category(category)
                .badge(flavour)
                .price(new BigDecimal(price))
                .description(description)
                .featured(true)
                .inStock(true)
                .build();
    }
}
