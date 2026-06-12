package com.gloria.catalogo.media;

import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** Sirve las imágenes subidas (carpeta externa) en /media/**. */
@Configuration
public class MediaConfig implements WebMvcConfigurer {

    private final String location;

    public MediaConfig(@Value("${app.media.path}") String mediaPath) {
        String uri = Paths.get(mediaPath).toAbsolutePath().normalize().toUri().toString();
        this.location = uri.endsWith("/") ? uri : uri + "/";
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // PathResourceResolver de Spring rechaza por defecto los escapes "../".
        registry.addResourceHandler("/media/**")
                .addResourceLocations(location)
                .setCachePeriod(3600);
    }
}
