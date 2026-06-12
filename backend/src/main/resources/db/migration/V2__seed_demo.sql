-- Datos de DEMO totalmente FICTICIOS (sin marcas reales).
-- 3 categorías (espejo del diseño) + 10 productos repartidos + propiedades.
-- created_at escalonado para que el orden "novedades" sea significativo.

-- ----------------------------------------------------------------------------
-- Categorías (3, igual que las secciones del diseño)
-- ----------------------------------------------------------------------------
INSERT INTO categoria (nombre, slug, descripcion, orden, activo) VALUES
  ('Perfumes',            'perfumes', 'Fragancias árabes de autor seleccionadas por Gloria.',     1, TRUE),
  ('Cuidado de la piel',  'cuidado',  'Cremas, sérums y aceites naturales para rostro y cuerpo.',  2, TRUE),
  ('Cabello & Cosmética', 'cabello',  'Champús, sérums, esmaltes y jabones artesanos.',            3, TRUE);

-- ----------------------------------------------------------------------------
-- Productos (10) — nombres, precios y ventas ficticios
-- categoria_id resuelto por subconsulta sobre el slug (robusto ante el AUTO_INCREMENT)
-- ----------------------------------------------------------------------------
INSERT INTO producto
  (nombre, nombre_arabe, descripcion, precio, categoria_id, imagen_url, destacado, ventas, med, icono, activo, created_at)
VALUES
  -- Perfumes
  ('Esencia Solara', 'إيسنسيا',
   'Perfume floral cálido con notas de ámbar y jazmín. Estela luminosa de larga duración.',
   59.90, (SELECT id FROM categoria WHERE slug='perfumes'), '/img/esencia-solara.png', TRUE,  320, '100 ml', 'frasco', TRUE, NOW() - INTERVAL 3 DAY),
  ('Noche de Lúa', 'ليلة',
   'Fragancia nocturna amaderada y envolvente, con oud y vainilla. Carácter intenso.',
   72.00, (SELECT id FROM categoria WHERE slug='perfumes'), '/img/noche-de-lua.png', TRUE,  410, '90 ml',  'frasco', TRUE, NOW() - INTERVAL 10 DAY),
  ('Brisa Cítrica', NULL,
   'Colonia fresca de bergamota, limón y menta. Ligera y versátil para el día.',
   39.50, (SELECT id FROM categoria WHERE slug='perfumes'), '/img/brisa-citrica.png', FALSE, 150, '125 ml', 'frasco', TRUE, NOW() - INTERVAL 25 DAY),
  ('Ámbar Real', 'عنبر',
   'Oriental especiado con fondo ambarado y rosa. Elegante y duradero.',
   65.00, (SELECT id FROM categoria WHERE slug='perfumes'), '/img/ambar-real.png', FALSE, 205, '100 ml', 'frasco', TRUE, NOW() - INTERVAL 40 DAY),

  -- Cuidado de la piel
  ('Sérum Aurora', NULL,
   'Sérum facial iluminador con vitamina C. Unifica el tono y aporta luminosidad.',
   34.90, (SELECT id FROM categoria WHERE slug='cuidado'), '/img/serum-aurora.png', TRUE,  280, '30 ml',  'gota',  TRUE, NOW() - INTERVAL 6 DAY),
  ('Crema Nimbo', NULL,
   'Hidratante facial de textura ligera con ácido hialurónico. Para uso diario.',
   28.00, (SELECT id FROM categoria WHERE slug='cuidado'), '/img/crema-nimbo.png', FALSE, 190, '50 ml',  'tarro', TRUE, NOW() - INTERVAL 18 DAY),
  ('Aceite Dunas', NULL,
   'Aceite corporal nutritivo de argán y jojoba. Absorción rápida, sin residuo graso.',
   24.90, (SELECT id FROM categoria WHERE slug='cuidado'), NULL,                     TRUE,  230, '100 ml', 'gota',  TRUE, NOW() - INTERVAL 30 DAY),

  -- Cabello & Cosmética
  ('Champú Seda', NULL,
   'Champú nutritivo con argán y colágeno. Suaviza y aporta brillo desde el primer uso.',
   11.90, (SELECT id FROM categoria WHERE slug='cabello'), '/img/champu-seda.png', FALSE, 140, '400 ml', 'frasco',      TRUE, NOW() - INTERVAL 14 DAY),
  ('Sérum Brillo', NULL,
   'Sérum capilar de queratina. Repara las puntas y controla el encrespado.',
   9.50,  (SELECT id FROM categoria WHERE slug='cabello'), '/img/serum-brillo.png', FALSE,  95, '60 ml',  'gota',        TRUE, NOW() - INTERVAL 50 DAY),
  ('Esmalte Coral', NULL,
   'Esmalte de uñas de alta cobertura y color intenso. Acabado duradero.',
   6.00,  (SELECT id FROM categoria WHERE slug='cabello'), '/img/esmalte-coral.png', TRUE,  175, 'ud.',    'pintalabios', TRUE, NOW() - INTERVAL 1 DAY);

-- ----------------------------------------------------------------------------
-- Propiedades / chips (varias por producto)
-- ----------------------------------------------------------------------------
INSERT INTO producto_propiedad (producto_id, texto) VALUES
  ((SELECT id FROM producto WHERE nombre='Esencia Solara'), 'Floral'),
  ((SELECT id FROM producto WHERE nombre='Esencia Solara'), 'Larga duración'),
  ((SELECT id FROM producto WHERE nombre='Esencia Solara'), 'Unisex'),
  ((SELECT id FROM producto WHERE nombre='Noche de Lúa'),   'Amaderado'),
  ((SELECT id FROM producto WHERE nombre='Noche de Lúa'),   'Intenso'),
  ((SELECT id FROM producto WHERE nombre='Brisa Cítrica'),  'Fresco'),
  ((SELECT id FROM producto WHERE nombre='Brisa Cítrica'),  'Cítrico'),
  ((SELECT id FROM producto WHERE nombre='Ámbar Real'),     'Oriental'),
  ((SELECT id FROM producto WHERE nombre='Ámbar Real'),     'Especiado'),
  ((SELECT id FROM producto WHERE nombre='Sérum Aurora'),   'Vitamina C'),
  ((SELECT id FROM producto WHERE nombre='Sérum Aurora'),   'Iluminador'),
  ((SELECT id FROM producto WHERE nombre='Crema Nimbo'),    'Hidratante'),
  ((SELECT id FROM producto WHERE nombre='Aceite Dunas'),   'Argán'),
  ((SELECT id FROM producto WHERE nombre='Aceite Dunas'),   'Nutritivo'),
  ((SELECT id FROM producto WHERE nombre='Champú Seda'),    'Nutritivo'),
  ((SELECT id FROM producto WHERE nombre='Sérum Brillo'),   'Anti-frizz'),
  ((SELECT id FROM producto WHERE nombre='Esmalte Coral'),  'Color intenso'),
  ((SELECT id FROM producto WHERE nombre='Esmalte Coral'),  'Larga duración');
