package com.gloria.catalogo.producto;

import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.JoinType;

/**
 * Fábrica de {@link Specification} para el filtrado dinámico de productos.
 * Cada filtro devuelve {@code null} cuando su entrada está vacía; se combinan
 * con {@code Stream...filter(nonNull).reduce(base, ::and)} (en Spring Data 4
 * {@code and(null)} NO es nulo-seguro).
 */
public final class ProductoSpecifications {

    private ProductoSpecifications() {
    }

    /** Solo productos activos (base del público). */
    public static Specification<Producto> activo() {
        return (root, query, cb) -> cb.isTrue(root.get("activo"));
    }

    /** Igualdad de activo para el admin (null = no filtra: ve activos e inactivos). */
    public static Specification<Producto> activoEq(Boolean activo) {
        return activo == null ? null : (root, query, cb) -> cb.equal(root.get("activo"), activo);
    }

    /**
     * Coincide con la categoría por slug O con su categoría padre por slug, de
     * modo que un slug raíz captura todas sus hojas (árbol de 2 niveles) y una
     * hoja se filtra a sí misma.
     */
    public static Specification<Producto> categoriaSlugSubtree(String slug) {
        if (slug == null || slug.isBlank()) {
            return null;
        }
        return (root, query, cb) -> {
            var categoria = root.join("categoria", JoinType.INNER);
            var parent = categoria.join("parent", JoinType.LEFT);
            return cb.or(cb.equal(categoria.get("slug"), slug),
                    cb.equal(parent.get("slug"), slug));
        };
    }

    public static Specification<Producto> genero(Genero genero) {
        return genero == null ? null : (root, query, cb) -> cb.equal(root.get("genero"), genero);
    }

    public static Specification<Producto> feromonas(Boolean feromonas) {
        return feromonas == null ? null : (root, query, cb) -> cb.equal(root.get("feromonas"), feromonas);
    }

    public static Specification<Producto> disponibilidad(Disponibilidad disponibilidad) {
        return disponibilidad == null ? null
                : (root, query, cb) -> cb.equal(root.get("disponibilidad"), disponibilidad);
    }

    public static Specification<Producto> liquidacion(Boolean liquidacion) {
        return liquidacion == null ? null : (root, query, cb) -> cb.equal(root.get("liquidacion"), liquidacion);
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
