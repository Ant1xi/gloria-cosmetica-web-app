package com.gloria.catalogo.categoria;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Casos de uso de lectura de categorías. */
@Service
public class CategoriaService {

    private final CategoriaRepository repository;

    public CategoriaService(CategoriaRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<CategoriaDto> listarActivas() {
        return repository.findByParentIsNullAndActivoTrueOrderByOrdenAsc().stream()
                .map(CategoriaMapper::toTree)
                .toList();
    }
}
