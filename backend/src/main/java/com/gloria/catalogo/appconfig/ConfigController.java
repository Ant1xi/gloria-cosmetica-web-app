package com.gloria.catalogo.appconfig;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Configuración pública (GET /api/config). Sirve el número de WhatsApp por ENV. */
@RestController
@RequestMapping("/api/config")
public class ConfigController {

    private final String whatsappNumber;

    public ConfigController(@Value("${app.whatsapp.number}") String whatsappNumber) {
        this.whatsappNumber = whatsappNumber;
    }

    @GetMapping
    public ConfigDto get() {
        return new ConfigDto(whatsappNumber);
    }
}
