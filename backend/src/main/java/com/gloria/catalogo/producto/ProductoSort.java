package com.gloria.catalogo.producto;

import org.springframework.data.domain.Sort;

/**
 * Modos de ordenación admitidos por la API y su traducción a {@link Sort}.
 * El parámetro {@code orden} es la única fuente de la ordenación (no se admite
 * un {@code ?sort=} crudo).
 */
public enum ProductoSort {

    PRECIO_ASC(Sort.by(Sort.Direction.ASC, "precio")),
    PRECIO_DESC(Sort.by(Sort.Direction.DESC, "precio")),
    MAS_VENDIDOS(Sort.by(Sort.Direction.DESC, "ventas")),
    NOVEDADES(Sort.by(Sort.Direction.DESC, "createdAt"));

    private final Sort sort;

    ProductoSort(Sort sort) {
        this.sort = sort;
    }

    public Sort toSort() {
        return sort;
    }

    /**
     * Traduce el valor recibido en la query. Ausente/vacío -> NOVEDADES (por defecto).
     *
     * @throws IllegalArgumentException si el valor no es reconocido (lo traduce a 400).
     */
    public static ProductoSort from(String raw) {
        if (raw == null || raw.isBlank()) {
            return NOVEDADES;
        }
        return switch (raw) {
            case "precio_asc" -> PRECIO_ASC;
            case "precio_desc" -> PRECIO_DESC;
            case "mas_vendidos" -> MAS_VENDIDOS;
            case "novedades" -> NOVEDADES;
            default -> throw new IllegalArgumentException("orden inválido: " + raw);
        };
    }
}
