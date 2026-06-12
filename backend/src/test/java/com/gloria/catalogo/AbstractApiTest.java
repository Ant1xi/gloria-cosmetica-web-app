package com.gloria.catalogo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Base de los tests de API: arranca el contexto con MockMvc y fija secretos de
 * PRUEBA (no son secretos reales; usan un admin de test aparte para no tocar el
 * admin de desarrollo). Requiere MariaDB en marcha (igual que el resto del proyecto).
 */
@SpringBootTest
@AutoConfigureMockMvc
public abstract class AbstractApiTest {

    @Autowired
    protected MockMvc mockMvc;

    @DynamicPropertySource
    static void testProperties(DynamicPropertyRegistry registry) {
        registry.add("app.security.jwt.secret", () -> "test-secret-solo-para-pruebas-0123456789-abc");
        registry.add("app.admin.email", () -> "test-admin@gloria.local");
        registry.add("app.admin.password", () -> "test-admin-pass");
    }
}
