package com.gloria.catalogo.auth;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

import com.gloria.catalogo.AbstractApiTest;

/** Login del admin: credenciales válidas → token; inválidas → 401. */
class AuthLoginTest extends AbstractApiTest {

    @Test
    void credencialesValidasDevuelvenToken() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"test-admin@gloria.local\",\"password\":\"test-admin-pass\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test
    void credencialesInvalidasDevuelven401() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"test-admin@gloria.local\",\"password\":\"incorrecta\"}"))
                .andExpect(status().isUnauthorized());
    }
}
