package com.gloria.catalogo.producto.admin;

import com.gloria.catalogo.producto.Disponibilidad;

/** Filtros del listado admin. activo=null → ve activos e inactivos. */
public record AdminProductoQuery(
        Boolean activo,
        String categoria,
        Disponibilidad disponibilidad,
        Boolean liquidacion,
        String q) {
}
