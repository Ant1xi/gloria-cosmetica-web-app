package com.gloria.catalogo.producto.admin;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import com.gloria.catalogo.AbstractApiTest;
import com.gloria.catalogo.auth.JwtService;

/**
 * Reglas de autorización del área admin, ejercitando el filtro JWT real:
 * sin token → 401, rol erróneo → 403, ROLE_ADMIN → 200.
 */
class AdminProductoSecurityTest extends AbstractApiTest {

    @Autowired
    JwtService jwtService;

    @Test
    void sinTokenDevuelve401() throws Exception {
        mockMvc.perform(get("/api/admin/productos"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void conRolIncorrectoDevuelve403() throws Exception {
        String token = jwtService.issue("user@gloria.local", "USER");
        mockMvc.perform(get("/api/admin/productos").header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden());
    }

    @Test
    void conRolAdminDevuelve200() throws Exception {
        String token = jwtService.issue("admin@gloria.local", "ADMIN");
        mockMvc.perform(get("/api/admin/productos").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }
}
