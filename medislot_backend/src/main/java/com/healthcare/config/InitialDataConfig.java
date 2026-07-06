package com.healthcare.config;

import java.time.LocalDate;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.healthcare.entities.UserEntity;
import com.healthcare.entities.UserRole;
import com.healthcare.repository.UserRepository;

import lombok.extern.slf4j.Slf4j;

@Configuration
@Slf4j
public class InitialDataConfig {

    @Bean
    public CommandLineRunner seedData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() == 0) {
                log.info("Seeding initial data...");
                
                // Create Admin
                UserEntity admin = new UserEntity();
                admin.setFirstName("Admin");
                admin.setLastName("User");
                admin.setEmail("admin@care.sync");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setPhone("1234567890");
                admin.setDob(LocalDate.of(1990, 1, 1));
                admin.setRole(UserRole.ROLE_ADMIN);
                userRepository.save(admin);
                
                log.info("Initial data seeded. Admin: admin@care.sync / admin123");
            }
        };
    }
}
