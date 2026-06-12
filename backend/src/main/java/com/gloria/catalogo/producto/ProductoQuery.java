package com.gloria.catalogo.producto;

/** Filtros normalizados de búsqueda pública. Orden y paginación van en el Pageable. */
public record ProductoQuery(
        String categoria,
        Genero genero,
        Boolean feromonas,
        Disponibilidad disponibilidad,
        String q) {
}
