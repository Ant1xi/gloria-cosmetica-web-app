package com.gloria.catalogo.producto.admin;

import java.util.List;
import java.util.Objects;
import java.util.stream.Stream;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.gloria.catalogo.categoria.Categoria;
import com.gloria.catalogo.categoria.CategoriaRepository;
import com.gloria.catalogo.common.error.NotFoundException;
import com.gloria.catalogo.common.web.PagedResponse;
import com.gloria.catalogo.producto.Producto;
import com.gloria.catalogo.producto.ProductoPropiedad;
import com.gloria.catalogo.producto.ProductoPropiedadRepository;
import com.gloria.catalogo.producto.ProductoRepository;
import com.gloria.catalogo.producto.ProductoSpecifications;

/** Casos de uso de escritura y consulta del almacén digital (admin). */
@Service
public class AdminProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;
    private final ProductoPropiedadRepository propiedadRepository;

    public AdminProductoService(ProductoRepository productoRepository,
                                CategoriaRepository categoriaRepository,
                                ProductoPropiedadRepository propiedadRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
        this.propiedadRepository = propiedadRepository;
    }

    @Transactional(readOnly = true)
    public PagedResponse<AdminProductoDto> buscar(AdminProductoQuery query, int page, int size) {
        Specification<Producto> spec = Stream.of(
                        ProductoSpecifications.activoEq(query.activo()),
                        ProductoSpecifications.categoriaSlugSubtree(query.categoria()),
                        ProductoSpecifications.disponibilidad(query.disponibilidad()),
                        ProductoSpecifications.liquidacion(query.liquidacion()),
                        ProductoSpecifications.nombreLike(query.q()))
                .filter(Objects::nonNull)
                .reduce(Specification::and)
                .orElse(null); // sin filtros: todos
        Page<Producto> result = productoRepository.findAll(spec,
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt")));
        return PagedResponse.from(result, AdminProductoMapper::toDto);
    }

    @Transactional(readOnly = true)
    public AdminProductoDto detalle(Long id) {
        return AdminProductoMapper.toDto(cargar(id));
    }

    @Transactional
    public AdminProductoDto crear(ProductoRequest req) {
        Categoria categoria = cargarCategoria(req.categoriaId());
        validarGenero(req, categoria);
        Producto p = new Producto();
        AdminProductoMapper.aplicar(p, req, categoria);
        p.setActivo(true); // un alta nace visible; ocúltala con PATCH .../estado
        Producto guardado = productoRepository.save(p);
        guardarPropiedades(guardado, req.propiedades());
        return AdminProductoMapper.toDto(guardado);
    }

    @Transactional
    public AdminProductoDto actualizar(Long id, ProductoRequest req) {
        Producto p = cargar(id);
        Categoria categoria = cargarCategoria(req.categoriaId());
        validarGenero(req, categoria);
        AdminProductoMapper.aplicar(p, req, categoria);
        propiedadRepository.deleteByProductoId(id);
        guardarPropiedades(p, req.propiedades());
        return AdminProductoMapper.toDto(productoRepository.save(p));
    }

    @Transactional
    public AdminProductoDto cambiarEstado(Long id, boolean activo) {
        Producto p = cargar(id);
        p.setActivo(activo);
        return AdminProductoMapper.toDto(productoRepository.save(p));
    }

    @Transactional
    public void eliminar(Long id) {
        Producto p = cargar(id);
        productoRepository.delete(p); // las propiedades caen por ON DELETE CASCADE
    }

    // --- helpers ---

    private Producto cargar(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Producto no encontrado: " + id));
    }

    private Categoria cargarCategoria(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Categoría no encontrada: " + id));
    }

    private void guardarPropiedades(Producto p, List<String> textos) {
        if (textos == null) {
            return;
        }
        textos.stream()
                .filter(t -> t != null && !t.isBlank())
                .forEach(t -> propiedadRepository.save(new ProductoPropiedad(p, t.trim())));
    }

    private void validarGenero(ProductoRequest req, Categoria categoria) {
        if (req.genero() != null && !esPerfume(categoria)) {
            throw new IllegalArgumentException("genero: solo aplicable a perfumes");
        }
    }

    private boolean esPerfume(Categoria c) {
        if ("perfumes".equals(c.getSlug())) {
            return true;
        }
        return c.getParent() != null && "perfumes".equals(c.getParent().getSlug());
    }
}
