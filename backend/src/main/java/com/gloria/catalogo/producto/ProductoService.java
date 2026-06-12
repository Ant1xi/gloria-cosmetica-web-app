package com.gloria.catalogo.producto;

import java.util.Objects;
import java.util.stream.Stream;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.gloria.catalogo.common.error.NotFoundException;
import com.gloria.catalogo.common.web.PagedResponse;

/** Casos de uso de lectura de productos: búsqueda paginada y detalle. */
@Service
public class ProductoService {

    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public PagedResponse<ProductoDto> buscar(ProductoQuery query, Pageable pageable) {
        // Los filtros ausentes devuelven null y se descartan; el resto se
        // combina con AND sobre la spec base "activo()". En Spring Data 4
        // and(null) ya no es nulo-seguro, por eso se filtran antes.
        Specification<Producto> spec = Stream.of(
                        ProductoSpecifications.categoriaSlugSubtree(query.categoria()),
                        ProductoSpecifications.genero(query.genero()),
                        ProductoSpecifications.feromonas(query.feromonas()),
                        ProductoSpecifications.disponibilidad(query.disponibilidad()),
                        ProductoSpecifications.nombreLike(query.q()))
                .filter(Objects::nonNull)
                .reduce(ProductoSpecifications.activo(), Specification::and);

        Page<Producto> page = repository.findAll(spec, pageable);
        return PagedResponse.from(page, ProductoMapper::toDto);
    }

    @Transactional(readOnly = true)
    public ProductoDetalleDto obtenerDetalle(Long id) {
        return repository.findByIdAndActivoTrue(id)
                .map(ProductoMapper::toDetalle)
                .orElseThrow(() -> new NotFoundException("Producto no encontrado: " + id));
    }
}
