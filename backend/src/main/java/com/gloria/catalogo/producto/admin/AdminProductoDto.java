package com.gloria.catalogo.producto.admin;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import com.gloria.catalogo.producto.Disponibilidad;
import com.gloria.catalogo.producto.Genero;

/** Vista completa de producto para el admin: INCLUYE precio y todos los campos internos. */
public record AdminProductoDto(
        Long id,
        String nombre,
        String nombreArabe,
        String descripcion,
        BigDecimal precio,
        Long categoriaId,
        String categoriaSlug,
        String categoriaNombre,
        String imagenUrl,
        boolean destacado,
        int ventas,
        List<String> propiedades,
        String med,
        String icono,
        boolean activo,
        Genero genero,
        boolean feromonas,
        Disponibilidad disponibilidad,
        boolean liquidacion,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
