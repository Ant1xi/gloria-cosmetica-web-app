package com.gloria.catalogo.media;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/**
 * Guarda imágenes subidas en una carpeta externa (fuera de git). Valida tipo por
 * "magic bytes" (PNG/JPG/WEBP), genera un nombre UUID (no confía en el nombre
 * original) y protege contra path-traversal. Conserva la transparencia del PNG
 * (escritura binaria sin recodificar).
 */
@Service
public class MediaStorageService {

    private static final long MAX_BYTES = 5L * 1024 * 1024;

    private final Path baseDir;

    public MediaStorageService(@Value("${app.media.path}") String mediaPath) {
        this.baseDir = Paths.get(mediaPath).toAbsolutePath().normalize();
        try {
            Files.createDirectories(baseDir);
        } catch (IOException e) {
            throw new IllegalStateException("No se pudo crear el directorio de media: " + baseDir, e);
        }
    }

    /** Valida y almacena la imagen; devuelve su URL pública. */
    public String store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("El archivo está vacío");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new IllegalArgumentException("El archivo es demasiado grande");
        }
        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException e) {
            throw new IllegalStateException("No se pudo leer el archivo", e);
        }

        String ext = detectarExtension(bytes);
        if (ext == null) {
            throw new IllegalArgumentException("Tipo de archivo no permitido (solo PNG, JPG o WEBP)");
        }

        String nombre = UUID.randomUUID() + "." + ext;
        Path target = baseDir.resolve(nombre).normalize();
        if (!target.startsWith(baseDir)) { // guard de path-traversal
            throw new IllegalArgumentException("Ruta inválida");
        }
        try {
            Files.write(target, bytes);
        } catch (IOException e) {
            throw new IllegalStateException("No se pudo guardar el archivo", e);
        }
        return "/media/" + nombre;
    }

    /** Detecta el tipo real por los primeros bytes; null si no es PNG/JPG/WEBP. */
    private String detectarExtension(byte[] b) {
        if (b.length >= 8 && (b[0] & 0xFF) == 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47) {
            return "png";
        }
        if (b.length >= 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "jpg";
        }
        if (b.length >= 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "webp";
        }
        return null;
    }
}
