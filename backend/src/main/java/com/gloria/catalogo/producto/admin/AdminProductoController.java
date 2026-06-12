package com.gloria.catalogo.producto.admin;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.gloria.catalogo.common.web.PagedResponse;
import com.gloria.catalogo.producto.Disponibilidad;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/**
 * Almacén digital (solo ROLE_ADMIN). Defensa en profundidad: regla de URL en
 * SecurityConfig + {@code @PreAuthorize}. Devuelve DTOs admin (con precio).
 */
@RestController
@RequestMapping("/api/admin/productos")
@PreAuthorize("hasRole('ADMIN')")
@Validated
public class AdminProductoController {

    private final AdminProductoService service;

    public AdminProductoController(AdminProductoService service) {
        this.service = service;
    }

    /** GET — todos los productos (incl. inactivos) con filtros, paginado. */
    @GetMapping
    public PagedResponse<AdminProductoDto> listar(
            @RequestParam(required = false) Boolean activo,
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) Disponibilidad disponibilidad,
            @RequestParam(required = false) Boolean liquidacion,
            @RequestParam(required = false) @Size(max = 100) String q,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return service.buscar(new AdminProductoQuery(activo, categoria, disponibilidad, liquidacion, q), page, size);
    }

    @GetMapping("/{id}")
    public AdminProductoDto detalle(@PathVariable @Positive Long id) {
        return service.detalle(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminProductoDto crear(@Valid @RequestBody ProductoRequest req) {
        return service.crear(req);
    }

    @PutMapping("/{id}")
    public AdminProductoDto actualizar(@PathVariable @Positive Long id, @Valid @RequestBody ProductoRequest req) {
        return service.actualizar(id, req);
    }

    @PatchMapping("/{id}/estado")
    public AdminProductoDto cambiarEstado(@PathVariable @Positive Long id, @Valid @RequestBody EstadoRequest req) {
        return service.cambiarEstado(id, req.activo());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable @Positive Long id) {
        service.eliminar(id);
    }
}
