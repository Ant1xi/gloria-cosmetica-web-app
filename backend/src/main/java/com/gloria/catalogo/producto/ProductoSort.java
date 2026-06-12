package com.gloria.catalogo.producto;

import org.springframework.data.domain.Sort;

/**
 * Modos de ordenación del catálogo público y su traducción a {@link Sort}.
 * El precio es interno, así que no se ordena por él en el público.
 */
public enum ProductoSort {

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
     * Traduce el parámetro {@code orden}. Ausente/vacío → NOVEDADES; valor no
     * reconocido → {@link IllegalArgumentException} (la traduce a 400).
     */
    public static ProductoSort from(String raw) {
        if (raw == null || raw.isBlank()) {
            return NOVEDADES;
        }
        return switch (raw) {
            case "novedades" -> NOVEDADES;
            case "mas_vendidos" -> MAS_VENDIDOS;
            default -> throw new IllegalArgumentException("orden inválido: " + raw);
        };
    }
}
