package com.gloria.catalogo.producto;

import java.math.BigDecimal;
import java.util.List;

/** DTO de producto para el listado del catálogo. */
public record ProductoDto(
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
        String icono) {
}
