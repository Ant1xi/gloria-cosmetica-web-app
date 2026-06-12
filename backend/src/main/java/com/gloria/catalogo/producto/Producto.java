package com.gloria.catalogo.producto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.hibernate.annotations.BatchSize;

import com.gloria.catalogo.categoria.Categoria;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

/**
 * Producto del catálogo. Entidad de solo lectura en esta fase.
 * {@code createdAt}/{@code updatedAt} los gestiona la BD (DEFAULT / ON UPDATE),
 * por eso se mapean como no insertables/actualizables.
 */
@Entity
@Table(name = "producto")
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 160)
    private String nombre;

    @Column(name = "nombre_arabe", length = 160)
    private String nombreArabe;

    @Column(nullable = false, length = 1000)
    private String descripcion;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precio;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;

    @Column(name = "imagen_url", length = 500)
    private String imagenUrl;

    @Column(nullable = false)
    private boolean destacado;

    @Column(nullable = false)
    private int ventas;

    @Column(length = 40)
    private String med;

    @Column(length = 20)
    private String icono;

    @Column(nullable = false)
    private boolean activo;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "producto", fetch = FetchType.LAZY)
    @BatchSize(size = 20)
    private List<ProductoPropiedad> propiedades;

    protected Producto() {
        // requerido por JPA
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getNombreArabe() {
        return nombreArabe;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public BigDecimal getPrecio() {
        return precio;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public String getImagenUrl() {
        return imagenUrl;
    }

    public boolean isDestacado() {
        return destacado;
    }

    public int getVentas() {
        return ventas;
    }

    public String getMed() {
        return med;
    }

    public String getIcono() {
        return icono;
    }

    public boolean isActivo() {
        return activo;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public List<ProductoPropiedad> getPropiedades() {
        return propiedades;
    }
}
