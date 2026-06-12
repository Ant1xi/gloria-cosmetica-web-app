package com.gloria.catalogo.producto.admin;

import java.util.List;

import com.gloria.catalogo.categoria.Categoria;
import com.gloria.catalogo.producto.Disponibilidad;
import com.gloria.catalogo.producto.Producto;
import com.gloria.catalogo.producto.ProductoPropiedad;

/** Conversión Producto <-> DTO/Request del admin. Utilidad estática sin estado. */
final class AdminProductoMapper {

    private AdminProductoMapper() {
    }

    static AdminProductoDto toDto(Producto p) {
        List<String> propiedades = p.getPropiedades() == null ? List.of()
                : p.getPropiedades().stream().map(ProductoPropiedad::getTexto).toList();
        return new AdminProductoDto(
                p.getId(), p.getNombre(), p.getNombreArabe(), p.getDescripcion(),
                p.getPrecio(),
                p.getCategoria().getId(), p.getCategoria().getSlug(), p.getCategoria().getNombre(),
                p.getImagenUrl(), p.isDestacado(), p.getVentas(), propiedades,
                p.getMed(), p.getIcono(), p.isActivo(),
                p.getGenero(), p.isFeromonas(), p.getDisponibilidad(), p.isLiquidacion(),
                p.getCreatedAt(), p.getUpdatedAt());
    }

    /** Vuelca los campos escribibles del request en la entidad (categoría ya resuelta). */
    static void aplicar(Producto p, ProductoRequest req, Categoria categoria) {
        p.setNombre(req.nombre());
        p.setNombreArabe(req.nombreArabe());
        p.setDescripcion(req.descripcion());
        p.setPrecio(req.precio());
        p.setCategoria(categoria);
        p.setImagenUrl(req.imagenUrl());
        p.setDestacado(Boolean.TRUE.equals(req.destacado()));
        p.setVentas(req.ventas() == null ? 0 : req.ventas());
        p.setMed(req.med());
        p.setIcono(req.icono());
        p.setGenero(req.genero());
        p.setFeromonas(Boolean.TRUE.equals(req.feromonas()));
        p.setDisponibilidad(req.disponibilidad() == null ? Disponibilidad.EN_STOCK : req.disponibilidad());
        p.setLiquidacion(Boolean.TRUE.equals(req.liquidacion()));
    }
}
