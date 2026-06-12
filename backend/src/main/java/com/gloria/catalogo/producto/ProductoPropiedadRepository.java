package com.gloria.catalogo.producto;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface ProductoPropiedadRepository extends JpaRepository<ProductoPropiedad, Long> {

    /** Borra todas las propiedades de un producto (para reemplazarlas en la edición). */
    @Modifying
    @Query("delete from ProductoPropiedad p where p.producto.id = :productoId")
    void deleteByProductoId(Long productoId);
}
