package com.gloria.catalogo.producto;

import java.util.List;

/** DTO público de producto para el listado. SIN precio (interno). */
public record ProductoDto(
        Long id,
        String nombre,
        String nombreArabe,
        String descripcion,
        String categoriaSlug,
        String categoriaNombre,
        String imagenUrl,
        boolean destacado,
        int ventas,
        List<String> propiedades,
        String med,
        String icono,
        Genero genero,
        boolean feromonas,
        Disponibilidad disponibilidad,
        boolean liquidacion) {
}
