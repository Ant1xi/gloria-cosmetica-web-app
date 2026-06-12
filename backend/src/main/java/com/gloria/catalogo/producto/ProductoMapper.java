package com.gloria.catalogo.producto;

import java.util.List;

/** Conversión Producto -> DTOs. Utilidad estática sin estado. */
final class ProductoMapper {

    private ProductoMapper() {
    }

    static ProductoDto toDto(Producto p) {
        return new ProductoDto(
                p.getId(),
                p.getNombre(),
                p.getNombreArabe(),
                p.getDescripcion(),
                p.getPrecio(),
                p.getCategoria().getSlug(),
                p.getCategoria().getNombre(),
                p.getImagenUrl(),
                p.isDestacado(),
                p.getVentas(),
                propsTexto(p),
                p.getMed(),
                p.getIcono());
    }

    static ProductoDetalleDto toDetalle(Producto p) {
        return new ProductoDetalleDto(
                p.getId(),
                p.getNombre(),
                p.getNombreArabe(),
                p.getDescripcion(),
                p.getPrecio(),
                p.getCategoria().getSlug(),
                p.getCategoria().getNombre(),
                p.getImagenUrl(),
                p.isDestacado(),
                p.getVentas(),
                propsTexto(p),
                p.getMed(),
                p.getIcono(),
                p.getCreatedAt(),
                p.getUpdatedAt());
    }

    private static List<String> propsTexto(Producto p) {
        return p.getPropiedades().stream()
                .map(ProductoPropiedad::getTexto)
                .toList();
    }
}
