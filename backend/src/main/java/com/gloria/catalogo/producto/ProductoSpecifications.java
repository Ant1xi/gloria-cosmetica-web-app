package com.gloria.catalogo.producto;

import java.math.BigDecimal;

import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.JoinType;

/**
 * Fábrica de {@link Specification} para el filtrado dinámico de productos.
 * Cada filtro devuelve {@code null} cuando su entrada está vacía; encadenarlos
 * con {@code .and(...)} es nulo-seguro en Spring Data, así que los filtros
 * ausentes simplemente no aplican.
 */
public final class ProductoSpecifications {

    private ProductoSpecifications() {
    }

    /** Filtro base siempre aplicado: solo productos activos. */
    public static Specification<Producto> activo() {
        return (root, query, cb) -> cb.isTrue(root.get("activo"));
    }

    /** Filtra por el slug de la categoría (join producto -> categoria). */
    public static Specification<Producto> categoriaSlug(String slug) {
        if (slug == null || slug.isBlank()) {
            return null;
        }
        return (root, query, cb) ->
                cb.equal(root.join("categoria", JoinType.INNER).get("slug"), slug);
    }

    public static Specification<Producto> precioMin(BigDecimal min) {
        if (min == null) {
            return null;
        }
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("precio"), min);
    }

    public static Specification<Producto> precioMax(BigDecimal max) {
        if (max == null) {
            return null;
        }
        return (root, query, cb) -> cb.lessThanOrEqualTo(root.get("precio"), max);
    }

    /** Búsqueda por nombre, insensible a mayúsculas. */
    public static Specification<Producto> nombreLike(String q) {
        if (q == null || q.isBlank()) {
            return null;
        }
        String like = "%" + q.trim().toLowerCase() + "%";
        return (root, query, cb) -> cb.like(cb.lower(root.get("nombre")), like);
    }
}
