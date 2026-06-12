package com.gloria.catalogo.auth;

/** Respuesta del login: el JWT y su validez en minutos. */
public record TokenResponse(String token, long expiresInMinutes) {
}
