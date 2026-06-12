package com.gloria.catalogo.producto.admin;

import jakarta.validation.constraints.NotNull;

/** Cuerpo de PATCH .../estado: activa o desactiva el producto. */
public record EstadoRequest(@NotNull Boolean activo) {
}
