package com.gloria.catalogo.categoria;

import java.util.List;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    /** Raíces activas (con sus hijos) ordenadas, para el árbol del menú/filtros. */
    @EntityGraph(attributePaths = "children")
    List<Categoria> findByParentIsNullAndActivoTrueOrderByOrdenAsc();
}
