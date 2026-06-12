package com.gloria.catalogo.producto;

import java.math.BigDecimal;

/**
 * Filtros normalizados de búsqueda de productos. La ordenación y la paginación
 * viajan aparte en el {@link org.springframework.data.domain.Pageable}.
 */
public record ProductoQuery(
        String categoria,
        BigDecimal precioMin,
        BigDecimal precioMax,
        String q) {
}
