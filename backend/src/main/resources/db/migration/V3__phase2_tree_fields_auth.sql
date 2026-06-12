-- Fase 2: árbol de categorías (2 niveles), nuevos atributos de producto,
-- precio interno/nullable, tabla de usuario (admin) y RESEED limpio de la demo.
-- Aditivo y forward-only. NO se tocan V1/V2. Las entidades reflejan estas
-- columnas para que ddl-auto=validate siga pasando.

-- ============================================================
-- 1) Esquema
-- ============================================================

-- categoria: self-FK para un árbol de 2 niveles
ALTER TABLE categoria
    ADD COLUMN parent_id BIGINT NULL,
    ADD CONSTRAINT fk_categoria_parent FOREIGN KEY (parent_id) REFERENCES categoria (id);
CREATE INDEX ix_categoria_parent ON categoria (parent_id);

-- producto: nuevos atributos + precio ahora NULLABLE (interno, nunca en DTO público)
ALTER TABLE producto
    ADD COLUMN genero         VARCHAR(10) NULL,                       -- HOMBRE|MUJER|UNISEX (solo perfumes)
    ADD COLUMN feromonas      BOOLEAN     NOT NULL DEFAULT FALSE,
    ADD COLUMN disponibilidad VARCHAR(20) NOT NULL DEFAULT 'EN_STOCK',-- EN_STOCK|SIN_STOCK|BAJO_ENCARGO
    ADD COLUMN liquidacion    BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE producto MODIFY COLUMN precio DECIMAL(10,2) NULL;

CREATE INDEX ix_producto_genero         ON producto (genero);
CREATE INDEX ix_producto_disponibilidad ON producto (disponibilidad);
CREATE INDEX ix_producto_liquidacion    ON producto (liquidacion);

-- usuario (admin única). Se siembra en el arranque (AdminSeeder), no aquí:
-- el hash BCrypt depende de un secreto de runtime.
CREATE TABLE usuario (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    email         VARCHAR(190) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    rol           VARCHAR(20)  NOT NULL,
    created_at    DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT uq_usuario_email UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2) Reseed limpio a la nueva taxonomía
-- ============================================================

-- Borrar la demo anterior (chips caen por ON DELETE CASCADE, pero explícito).
DELETE FROM producto_propiedad;
DELETE FROM producto;

-- Reestructurar categorías:
--  - 'perfumes' sigue como raíz
--  - 'cuidado' se reconvierte en la raíz 'Cosmética'
--  - 'cabello' se retira (sin productos que la referencien ya)
UPDATE categoria SET nombre = 'Perfumes', parent_id = NULL, orden = 1 WHERE slug = 'perfumes';
UPDATE categoria
    SET nombre = 'Cosmética', slug = 'cosmetica',
        descripcion = 'Cosmética facial y capilar seleccionada por Gloria.',
        parent_id = NULL, orden = 2
    WHERE slug = 'cuidado';
DELETE FROM categoria WHERE slug = 'cabello';

-- 4 hojas bajo 'Cosmética' (variable para evitar el conflicto INSERT-sobre-misma-tabla)
SET @cosmetica := (SELECT id FROM categoria WHERE slug = 'cosmetica');
INSERT INTO categoria (parent_id, nombre, slug, descripcion, orden, activo) VALUES
    (@cosmetica, 'Cremas faciales',  'cremas-faciales',  'Hidratantes y sérums para el rostro.',          1, TRUE),
    (@cosmetica, 'Anti-acné',        'anti-acne',        'Tratamientos para piel con tendencia acnéica.', 2, TRUE),
    (@cosmetica, 'Protector solar',  'protector-solar',  'Protección solar facial y corporal.',           3, TRUE),
    (@cosmetica, 'Champú anticanas', 'champu-anticanas', 'Champús que atenúan las canas.',                4, TRUE);

-- Productos demo nuevos (~10). precio es INTERNO (nunca se expone en público).
-- imagen_url NULL en todos: se mostrarán con placeholder hasta subir imágenes en el admin.
INSERT INTO producto
    (nombre, nombre_arabe, descripcion, precio, categoria_id, imagen_url, destacado, ventas, med, icono,
     genero, feromonas, disponibilidad, liquidacion, activo, created_at)
VALUES
    -- Perfumes
    ('Esencia Solara', 'إيسنسيا',
     'Perfume floral cálido con notas de ámbar y jazmín. Estela luminosa de larga duración.',
     59.90, (SELECT id FROM categoria WHERE slug='perfumes'), NULL, TRUE,  320, '100 ml', 'frasco',
     'MUJER',  FALSE, 'EN_STOCK',     FALSE, TRUE, NOW() - INTERVAL 3 DAY),
    ('Noche de Lúa', 'ليلة',
     'Fragancia nocturna amaderada y envolvente, con oud y vainilla. Carácter intenso.',
     72.00, (SELECT id FROM categoria WHERE slug='perfumes'), NULL, TRUE,  410, '90 ml',  'frasco',
     'HOMBRE', TRUE,  'EN_STOCK',     FALSE, TRUE, NOW() - INTERVAL 10 DAY),
    ('Brisa Cítrica', NULL,
     'Colonia fresca de bergamota, limón y menta. Ligera y versátil para el día.',
     39.50, (SELECT id FROM categoria WHERE slug='perfumes'), NULL, FALSE, 150, '125 ml', 'frasco',
     'UNISEX', FALSE, 'EN_STOCK',     FALSE, TRUE, NOW() - INTERVAL 25 DAY),
    ('Ámbar Real', 'عنبر',
     'Oriental especiado con fondo ambarado y rosa. Elegante y duradero.',
     65.00, (SELECT id FROM categoria WHERE slug='perfumes'), NULL, FALSE, 205, '100 ml', 'frasco',
     'HOMBRE', FALSE, 'BAJO_ENCARGO', FALSE, TRUE, NOW() - INTERVAL 40 DAY),

    -- Cremas faciales
    ('Crema Hidratante Nimbo', NULL,
     'Hidratante facial de textura ligera con ácido hialurónico. Para uso diario.',
     28.00, (SELECT id FROM categoria WHERE slug='cremas-faciales'), NULL, TRUE,  190, '50 ml', 'tarro',
     NULL, FALSE, 'EN_STOCK', FALSE, TRUE, NOW() - INTERVAL 6 DAY),
    ('Sérum Iluminador Aurora', NULL,
     'Sérum facial con vitamina C. Unifica el tono y aporta luminosidad.',
     34.90, (SELECT id FROM categoria WHERE slug='cremas-faciales'), NULL, FALSE, 280, '30 ml', 'gota',
     NULL, FALSE, 'EN_STOCK', FALSE, TRUE, NOW() - INTERVAL 15 DAY),

    -- Anti-acné
    ('Gel Anti-acné Pureza', NULL,
     'Gel purificante para piel con tendencia acnéica. Matifica y reduce imperfecciones.',
     22.50, (SELECT id FROM categoria WHERE slug='anti-acne'), NULL, FALSE, 95, '50 ml', 'tarro',
     NULL, FALSE, 'SIN_STOCK', FALSE, TRUE, NOW() - INTERVAL 18 DAY),
    ('Sérum Anti-acné Equilibrio', NULL,
     'Sérum con niacinamida que regula el sebo y calma la piel.',
     26.00, (SELECT id FROM categoria WHERE slug='anti-acne'), NULL, FALSE, 140, '30 ml', 'gota',
     NULL, FALSE, 'EN_STOCK', TRUE, TRUE, NOW() - INTERVAL 30 DAY),

    -- Protector solar
    ('Protector Solar SPF50 Duna', NULL,
     'Protección solar facial SPF50 de acabado no graso. Uso diario.',
     24.90, (SELECT id FROM categoria WHERE slug='protector-solar'), NULL, TRUE, 230, '50 ml', 'tarro',
     NULL, FALSE, 'EN_STOCK', FALSE, TRUE, NOW() - INTERVAL 2 DAY),

    -- Champú anticanas
    ('Champú Anticanas Plata', NULL,
     'Champú que atenúa las canas progresivamente mientras nutre el cabello.',
     11.90, (SELECT id FROM categoria WHERE slug='champu-anticanas'), NULL, FALSE, 140, '400 ml', 'frasco',
     NULL, FALSE, 'EN_STOCK', FALSE, TRUE, NOW() - INTERVAL 14 DAY);

-- Propiedades / chips
INSERT INTO producto_propiedad (producto_id, texto) VALUES
    ((SELECT id FROM producto WHERE nombre='Esencia Solara'),             'Floral'),
    ((SELECT id FROM producto WHERE nombre='Esencia Solara'),             'Larga duración'),
    ((SELECT id FROM producto WHERE nombre='Noche de Lúa'),               'Amaderado'),
    ((SELECT id FROM producto WHERE nombre='Noche de Lúa'),               'Intenso'),
    ((SELECT id FROM producto WHERE nombre='Brisa Cítrica'),              'Fresco'),
    ((SELECT id FROM producto WHERE nombre='Brisa Cítrica'),              'Cítrico'),
    ((SELECT id FROM producto WHERE nombre='Ámbar Real'),                 'Oriental'),
    ((SELECT id FROM producto WHERE nombre='Ámbar Real'),                 'Especiado'),
    ((SELECT id FROM producto WHERE nombre='Crema Hidratante Nimbo'),     'Hidratante'),
    ((SELECT id FROM producto WHERE nombre='Crema Hidratante Nimbo'),     'Ácido hialurónico'),
    ((SELECT id FROM producto WHERE nombre='Sérum Iluminador Aurora'),    'Vitamina C'),
    ((SELECT id FROM producto WHERE nombre='Sérum Iluminador Aurora'),    'Iluminador'),
    ((SELECT id FROM producto WHERE nombre='Gel Anti-acné Pureza'),       'Matificante'),
    ((SELECT id FROM producto WHERE nombre='Gel Anti-acné Pureza'),       'Purificante'),
    ((SELECT id FROM producto WHERE nombre='Sérum Anti-acné Equilibrio'), 'Niacinamida'),
    ((SELECT id FROM producto WHERE nombre='Sérum Anti-acné Equilibrio'), 'Sebo-regulador'),
    ((SELECT id FROM producto WHERE nombre='Protector Solar SPF50 Duna'), 'SPF50'),
    ((SELECT id FROM producto WHERE nombre='Protector Solar SPF50 Duna'), 'No graso'),
    ((SELECT id FROM producto WHERE nombre='Champú Anticanas Plata'),     'Cubre canas'),
    ((SELECT id FROM producto WHERE nombre='Champú Anticanas Plata'),     'Nutritivo');
