package com.ranjitha.employeemanagement.auth;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.env.Environment;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * TEMPORARY: one-time admin password reset.
 *
 * Runs at startup only when both ADMIN_RESET_EMAIL and ADMIN_RESET_PASSWORD
 * are set. Updates the password of an EXISTING admin only; never creates or
 * deletes accounts and never touches employee data. The password is never
 * logged. Remove the variables after the reset.
 */
@Component
public class AdminPasswordResetRunner implements ApplicationRunner {

    private static final Logger log =
            LoggerFactory.getLogger(AdminPasswordResetRunner.class);

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final Environment environment;

    public AdminPasswordResetRunner(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder,
            Environment environment) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.environment = environment;
    }

    @Override
    public void run(ApplicationArguments args) {
        String email = environment.getProperty("ADMIN_RESET_EMAIL");
        String password = environment.getProperty("ADMIN_RESET_PASSWORD");

        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {
            return;
        }

        adminRepository.findByEmail(email.trim()).ifPresentOrElse(admin -> {
            admin.setPassword(passwordEncoder.encode(password));
            adminRepository.save(admin);
            log.info("Admin password reset applied for {}", admin.getEmail());
        }, () -> log.warn("Admin password reset skipped: no admin found for {}",
                email.trim()));
    }
}
