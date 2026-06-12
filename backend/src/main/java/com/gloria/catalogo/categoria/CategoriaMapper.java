package com.gloria.catalogo.categoria;

/** Conversión Categoria -> CategoriaDto. Utilidad estática sin estado. */
final class CategoriaMapper {

    private CategoriaMapper() {
    }

    static CategoriaDto toDto(Categoria c) {
        return new CategoriaDto(
                c.getId(),
                c.getNombre(),
                c.getSlug(),
                c.getDescripcion(),
                c.getOrden());
    }
}
