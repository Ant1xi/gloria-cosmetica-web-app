package com.gloria.catalogo.producto;

import java.time.LocalDateTime;
import java.util.List;

/** DTO público de detalle (GET /api/productos/{id}). SIN precio (interno). */
public record ProductoDetalleDto(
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
        boolean liquidacion,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
