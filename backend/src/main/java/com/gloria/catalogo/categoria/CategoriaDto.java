package com.gloria.catalogo.categoria;

/** DTO de categoría para la API pública (no se exponen entidades). */
public record CategoriaDto(
        Long id,
        String nombre,
        String slug,
        String descripcion,
        int orden) {
}
