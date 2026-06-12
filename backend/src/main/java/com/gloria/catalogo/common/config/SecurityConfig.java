package com.gloria.catalogo.common.config;

/**
 * HUECO DE FASE 2 — Spring Security + JWT (aún NO implementado).
 *
 * <p>Esta clase es un marcador intencional para que añadir seguridad sea
 * <em>aditivo</em>, sin tocar el resto del código. Cuando llegue la fase 2:
 *
 * <ol>
 *   <li>Añadir al {@code pom.xml} el starter de resource server (renombrado en
 *       Spring Boot 4): {@code spring-boot-starter-security-oauth2-resource-server}.</li>
 *   <li>Rellenar las propiedades JWT reservadas en {@code application.yml}
 *       ({@code spring.security.oauth2.resourceserver.jwt.*}).</li>
 *   <li>Convertir esta clase en una {@code @Configuration} con un único
 *       {@code @Bean SecurityFilterChain}, dejando público el catálogo de lectura:</li>
 * </ol>
 *
 * <pre>{@code
 * http.cors(Customizer.withDefaults())               // reutiliza app.cors.allowed-origin
 *     .csrf(csrf -> csrf.disable())                   // API JSON sin estado
 *     .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
 *     .authorizeHttpRequests(a -> a
 *         .requestMatchers(HttpMethod.GET, "/api/**").permitAll()   // catálogo público
 *         .anyRequest().authenticated())              // futuras escrituras/admin
 *     .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()));
 * }</pre>
 *
 * <p>El {@code GlobalExceptionHandler} ya devuelve un {@code ApiError} uniforme,
 * así que 401/403 pueden reutilizar ese mismo formato.
 */
final class SecurityConfig {

    private SecurityConfig() {
        // Marcador de fase 2; sin beans activos todavía.
    }
}
