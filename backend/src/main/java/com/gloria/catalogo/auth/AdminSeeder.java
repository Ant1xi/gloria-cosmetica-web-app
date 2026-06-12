package com.gloria.catalogo.auth;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Siembra la única admin (Gloria) en el arranque desde variables de entorno.
 * No vive en Flyway porque el hash BCrypt depende de un secreto de runtime.
 * Idempotente: crea si falta, re-hashea si la contraseña del ENV cambió.
 * Nunca registra la contraseña.
 */
@Component
public class AdminSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminSeeder.class);

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final String email;
    private final String password;

    public AdminSeeder(UsuarioRepository repository, PasswordEncoder passwordEncoder,
                       @Value("${app.admin.email:}") String email,
                       @Value("${app.admin.password:}") String password) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (email.isBlank() || password.isBlank()) {
            log.warn("Siembra de admin omitida: define ADMIN_EMAIL y ADMIN_PASSWORD "
                    + "(en backend/application-local.yml o por variable de entorno).");
            return;
        }
        repository.findByEmail(email).ifPresentOrElse(existente -> {
            if (!passwordEncoder.matches(password, existente.getPasswordHash())) {
                existente.setPasswordHash(passwordEncoder.encode(password));
                repository.save(existente);
                log.info("Contraseña de la admin actualizada para {}.", email);
            }
        }, () -> {
            repository.save(new Usuario(email, passwordEncoder.encode(password), Rol.ADMIN));
            log.info("Admin creada: {}.", email);
        });
    }
}
