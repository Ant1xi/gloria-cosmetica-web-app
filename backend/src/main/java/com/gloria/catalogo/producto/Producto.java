package com.gloria.catalogo.producto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.hibernate.annotations.BatchSize;

import com.gloria.catalogo.categoria.Categoria;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

/**
 * Producto del catálogo. Lectura en el público (vía DTO sin precio) y escritura
 * en el admin (vía setters). {@code precio} es INTERNO y nullable. Las fechas
 * las gestiona la BD (DEFAULT / ON UPDATE), por eso no tienen setter.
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

    /** Precio INTERNO (nunca se expone en DTOs públicos). Nullable. */
    @Column(precision = 10, scale = 2)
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

    /** Solo perfumes; null en el resto. */
    @Enumerated(EnumType.STRING)
    @Column(length = 10)
    private Genero genero;

    @Column(nullable = false)
    private boolean feromonas;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Disponibilidad disponibilidad;

    @Column(nullable = false)
    private boolean liquidacion;

    @Column(nullable = false)
    private boolean activo;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "producto", fetch = FetchType.LAZY)
    @BatchSize(size = 20)
    private List<ProductoPropiedad> propiedades;

    public Producto() {
        // requerido por JPA y usado por el alta del admin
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

    public Genero getGenero() {
        return genero;
    }

    public boolean isFeromonas() {
        return feromonas;
    }

    public Disponibilidad getDisponibilidad() {
        return disponibilidad;
    }

    public boolean isLiquidacion() {
        return liquidacion;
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

    // --- setters de campos escribibles (alta/edición desde el admin) ---

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setNombreArabe(String nombreArabe) {
        this.nombreArabe = nombreArabe;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public void setPrecio(BigDecimal precio) {
        this.precio = precio;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }

    public void setImagenUrl(String imagenUrl) {
        this.imagenUrl = imagenUrl;
    }

    public void setDestacado(boolean destacado) {
        this.destacado = destacado;
    }

    public void setVentas(int ventas) {
        this.ventas = ventas;
    }

    public void setMed(String med) {
        this.med = med;
    }

    public void setIcono(String icono) {
        this.icono = icono;
    }

    public void setGenero(Genero genero) {
        this.genero = genero;
    }

    public void setFeromonas(boolean feromonas) {
        this.feromonas = feromonas;
    }

    public void setDisponibilidad(Disponibilidad disponibilidad) {
        this.disponibilidad = disponibilidad;
    }

    public void setLiquidacion(boolean liquidacion) {
        this.liquidacion = liquidacion;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }
}
