package com.gloria.catalogo.producto.admin;

import java.math.BigDecimal;
import java.util.List;

import com.gloria.catalogo.producto.Disponibilidad;
import com.gloria.catalogo.producto.Genero;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

/**
 * Cuerpo de alta/edición de producto (semántica de reemplazo completo en PUT).
 * El estado activo se cambia por el endpoint PATCH .../estado, no aquí.
 * La regla "género solo para perfumes" se valida en el servicio (necesita la categoría).
 */
public record ProductoRequest(
        @NotBlank @Size(max = 160) String nombre,
        @Size(max = 160) String nombreArabe,
        @NotBlank @Size(max = 1000) String descripcion,
        @PositiveOrZero @Digits(integer = 8, fraction = 2) BigDecimal precio,
        @NotNull Long categoriaId,
        @Size(max = 500) String imagenUrl,
        Boolean destacado,
        @PositiveOrZero Integer ventas,
        @Size(max = 40) String med,
        @Size(max = 20) String icono,
        Genero genero,
        Boolean feromonas,
        Disponibilidad disponibilidad,
        Boolean liquidacion,
        @Size(max = 20) List<@NotBlank @Size(max = 120) String> propiedades) {
}
