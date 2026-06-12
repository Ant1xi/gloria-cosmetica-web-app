package com.gloria.catalogo.categoria;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Endpoints públicos de categorías. Solo orquesta; la lógica vive en el servicio. */
@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    private final CategoriaService service;

    public CategoriaController(CategoriaService service) {
        this.service = service;
    }

    /** GET /api/categorias — categorías activas ordenadas. */
    @GetMapping
    public List<CategoriaDto> listar() {
        return service.listarActivas();
    }
}
