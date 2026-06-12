package com.gloria.catalogo.categoria;

import java.util.List;

/** DTO de categoría para la API pública (árbol de 2 niveles vía {@code children}). */
public record CategoriaDto(
        Long id,
        String nombre,
        String slug,
        String descripcion,
        int orden,
        List<CategoriaDto> children) {
}
