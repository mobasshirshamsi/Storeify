package com.mobistore;

import com.mobistore.entity.Product;
import com.mobistore.entity.User;
import com.mobistore.entity.User.Role;
import com.mobistore.repository.ProductRepository;
import com.mobistore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

        @Autowired
        private ProductRepository productRepository;

        @Autowired
        private UserRepository userRepository;

        @Autowired
        private PasswordEncoder passwordEncoder;

        @Override
        public void run(String... args) throws Exception {
                // Initialize Admin and User if not exists
                if (userRepository.count() == 0) {
                        User admin = new User();
                        admin.setUsername("admin");
                        admin.setEmail("admin@example.com");
                        admin.setPassword(passwordEncoder.encode("admin123"));
                        admin.setRole(Role.ADMIN);
                        userRepository.save(admin);

                        User user = new User();
                        user.setUsername("user");
                        user.setEmail("user@example.com");
                        user.setPassword(passwordEncoder.encode("user123"));
                        user.setRole(Role.USER);
                        userRepository.save(user);
                }

                // Initialize Products if not exists
                if (productRepository.count() == 0) {
                        productRepository.saveAll(Arrays.asList(
                                        // Electronics
                                        Product.builder().name("MacBook Pro 16").brand("Apple").category("Laptops")
                                                        .description("Powerful M3 Max chip laptop for professionals.")
                                                        .price(2499.99).stock(50)
                                                        .imageUrl("https://images.unsplash.com/photo-1517336712468-0776482cb48f?w=800")
                                                        .build(),
                                        Product.builder().name("Dell XPS 13").brand("Dell").category("Laptops")
                                                        .description("Ultrathin and premium Windows laptop.")
                                                        .price(1299.99).stock(30)
                                                        .imageUrl("https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800")
                                                        .build(),
                                        Product.builder().name("Sony WH-1000XM5").brand("Sony").category("Audio")
                                                        .description("Industry-leading noise canceling headphones.")
                                                        .price(399.99).stock(100)
                                                        .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800")
                                                        .build(),

                                        // Smart Home
                                        Product.builder().name("Echo Dot (5th Gen)").brand("Amazon")
                                                        .category("Smart Home")
                                                        .description("Smart speaker with Alexa.").price(49.99)
                                                        .stock(200)
                                                        .imageUrl("https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800")
                                                        .build(),
                                        Product.builder().name("Philips Hue Bulb").brand("Philips")
                                                        .category("Smart Home")
                                                        .description("Smart LED light bulb with millions of colors.")
                                                        .price(24.99).stock(500)
                                                        .imageUrl("https://images.unsplash.com/photo-1550985543-f47f38aee65f?w=800")
                                                        .build(),

                                        // Fashion
                                        Product.builder().name("Classic White Tee").brand("Nike").category("Apparel")
                                                        .description("Comfortable cotton white t-shirt.").price(19.99)
                                                        .stock(1000)
                                                        .imageUrl("https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800")
                                                        .build(),
                                        Product.builder().name("Leather Jacket").brand("Zara").category("Apparel")
                                                        .description("Stylish black leather jacket for autumn.")
                                                        .price(149.99).stock(40)
                                                        .imageUrl("https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800")
                                                        .build(),

                                        // Grocery/Kitchen
                                        Product.builder().name("Espresso Machine").brand("Breville").category("Kitchen")
                                                        .description("High-quality espresso maker for home baristas.")
                                                        .price(699.99).stock(15)
                                                        .imageUrl("https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?w=800")
                                                        .build(),
                                        Product.builder().name("Gourmet Coffee Beans").brand("Starbucks")
                                                        .category("Food")
                                                        .description("1kg bag of premium roasted coffee beans.")
                                                        .price(29.99).stock(300)
                                                        .imageUrl("https://images.unsplash.com/photo-1559056191-75502db6c16d?w=800")
                                                        .build(),

                                        // Fitness
                                        Product.builder().name("Yoga Mat").brand("Lululemon").category("Fitness")
                                                        .description("Non-slip high-grip yoga mat.").price(88.00)
                                                        .stock(150)
                                                        .imageUrl("https://images.unsplash.com/photo-1592432678886-f831111626a5?w=800")
                                                        .build(),
                                        Product.builder().name("Dumbbell Set (20kg)").brand("Bowflex")
                                                        .category("Fitness")
                                                        .description("Adjustable weight dumbbell set.").price(249.99)
                                                        .stock(25)
                                                        .imageUrl("https://images.unsplash.com/photo-1638531762740-97058aa63483?w=800")
                                                        .build()));
                }
        }
}
