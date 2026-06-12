package com.gloria.catalogo.producto;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

/**
 * Propiedad/"chip" de un producto (relación 1:N). Texto corto que se muestra
 * como etiqueta en la tarjeta (p. ej. "Floral", "Larga duración").
 */
@Entity
@Table(name = "producto_propiedad")
public class ProductoPropiedad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "producto_id", nullable = false)
    private Producto producto;

    @Column(nullable = false, length = 120)
    private String texto;

    protected ProductoPropiedad() {
        // requerido por JPA
    }

    /** Alta desde el admin. */
    public ProductoPropiedad(Producto producto, String texto) {
        this.producto = producto;
        this.texto = texto;
    }

    public Long getId() {
        return id;
    }

    public Producto getProducto() {
        return producto;
    }

    public String getTexto() {
        return texto;
    }
}
