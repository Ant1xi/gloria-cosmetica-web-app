package com.gloria.catalogo.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/** Credenciales de acceso del admin. */
public record LoginRequest(
        @Email @NotBlank String email,
        @NotBlank String password) {
}
