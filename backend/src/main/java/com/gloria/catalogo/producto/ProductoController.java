package com.gloria.catalogo.producto;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.gloria.catalogo.common.web.PagedResponse;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

/**
 * Endpoints públicos de productos. Solo orquesta: traduce parámetros a un
 * {@link ProductoQuery} + {@link Pageable} y delega en el servicio. Nunca expone precio.
 */
@RestController
@RequestMapping("/api/productos")
@Validated
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    /**
     * GET /api/productos — listado paginado y filtrado de productos activos.
     * Orden público: solo novedades|mas_vendidos (el precio es interno).
     */
    @GetMapping
    public PagedResponse<ProductoDto> listar(
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) Genero genero,
            @RequestParam(required = false) Boolean feromonas,
            @RequestParam(required = false) Disponibilidad disponibilidad,
            @RequestParam(required = false) String orden,
            @RequestParam(required = false) @Size(max = 100) String q,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "12") @Min(1) @Max(60) int size) {

        Pageable pageable = PageRequest.of(page, size, ProductoSort.from(orden).toSort());
        ProductoQuery query = new ProductoQuery(categoria, genero, feromonas, disponibilidad, q);
        return service.buscar(query, pageable);
    }

    /** GET /api/productos/{id} — detalle de un producto activo (404 si no existe). */
    @GetMapping("/{id}")
    public ProductoDetalleDto detalle(@PathVariable @Positive Long id) {
        return service.obtenerDetalle(id);
    }
}
