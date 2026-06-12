package com.gloria.catalogo.categoria;

import java.util.Comparator;
import java.util.List;

/** Conversión Categoria -> CategoriaDto (árbol de 2 niveles). Utilidad estática. */
final class CategoriaMapper {

    private CategoriaMapper() {
    }

    /** Raíz con sus hijos activos ordenados. */
    static CategoriaDto toTree(Categoria c) {
        List<CategoriaDto> hijos = c.getChildren() == null ? List.of()
                : c.getChildren().stream()
                        .filter(Categoria::isActivo)
                        .sorted(Comparator.comparingInt(Categoria::getOrden))
                        .map(CategoriaMapper::toLeaf)
                        .toList();
        return new CategoriaDto(c.getId(), c.getNombre(), c.getSlug(), c.getDescripcion(), c.getOrden(), hijos);
    }

    /** Hoja (sin hijos). */
    static CategoriaDto toLeaf(Categoria c) {
        return new CategoriaDto(c.getId(), c.getNombre(), c.getSlug(), c.getDescripcion(), c.getOrden(), List.of());
    }
}
