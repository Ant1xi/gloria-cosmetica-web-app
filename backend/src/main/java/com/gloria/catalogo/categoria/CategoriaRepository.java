package com.gloria.catalogo.categoria;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    /** Categorías activas ordenadas por el campo {@code orden} para el menú y los filtros. */
    List<Categoria> findByActivoTrueOrderByOrdenAsc();
}
