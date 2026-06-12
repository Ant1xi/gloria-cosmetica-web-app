package com.gloria.catalogo.auth;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

/** Autenticación del admin. Solo orquesta; devuelve un JWT. */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(AuthenticationManager authenticationManager, JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    /** POST /api/auth/login — credenciales inválidas → 401 (vía handler). */
    @PostMapping("/login")
    public TokenResponse login(@Valid @RequestBody LoginRequest body) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(body.email(), body.password()));
        String role = auth.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "");
        return new TokenResponse(jwtService.issue(auth.getName(), role), jwtService.getExpirationMinutes());
    }
}
