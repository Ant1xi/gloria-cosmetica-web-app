package com.gloria.catalogo.producto;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ProductoRepository
        extends JpaRepository<Producto, Long>, JpaSpecificationExecutor<Producto> {

    /**
     * Listado paginado y filtrado. Trae {@code categoria} en la misma consulta
     * (ManyToOne, seguro con paginación); las {@code propiedades} se cargan en
     * lotes vía {@code @BatchSize} en la entidad para evitar el N+1 sin romper
     * la paginación con fetch de colección.
     */
    @EntityGraph(attributePaths = "categoria")
    @Override
    Page<Producto> findAll(Specification<Producto> spec, Pageable pageable);

    /** Detalle de un producto activo, con categoría y propiedades. */
    @EntityGraph(attributePaths = {"categoria", "propiedades"})
    Optional<Producto> findByIdAndActivoTrue(Long id);
}
