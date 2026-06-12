package com.gloria.catalogo.producto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/** DTO de detalle de producto (GET /api/productos/{id}). */
public record ProductoDetalleDto(
        Long id,
        String nombre,
        String nombreArabe,
        String descripcion,
        BigDecimal precio,
        String categoriaSlug,
        String categoriaNombre,
        String imagenUrl,
        boolean destacado,
        int ventas,
        List<String> propiedades,
        String med,
        String icono,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
