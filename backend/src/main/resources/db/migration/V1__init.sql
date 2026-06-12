-- Esquema inicial del catálogo público de Gloria.
-- MariaDB / InnoDB / utf8mb4. Flyway es el dueño del esquema (JPA solo valida).

-- ----------------------------------------------------------------------------
-- categoria
-- ----------------------------------------------------------------------------
CREATE TABLE categoria (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    nombre      VARCHAR(120) NOT NULL,
    slug        VARCHAR(140) NOT NULL,
    descripcion VARCHAR(500) NULL,
    orden       INT          NOT NULL DEFAULT 0,
    activo      BOOLEAN      NOT NULL DEFAULT TRUE,
    PRIMARY KEY (id),
    CONSTRAINT uq_categoria_slug UNIQUE (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX ix_categoria_activo ON categoria (activo);
CREATE INDEX ix_categoria_orden  ON categoria (orden);

-- ----------------------------------------------------------------------------
-- producto
-- ----------------------------------------------------------------------------
CREATE TABLE producto (
    id           BIGINT        NOT NULL AUTO_INCREMENT,
    nombre       VARCHAR(160)  NOT NULL,
    nombre_arabe VARCHAR(160)  NULL,
    descripcion  VARCHAR(1000) NOT NULL,
    precio       DECIMAL(10,2) NOT NULL,
    categoria_id BIGINT        NOT NULL,
    imagen_url   VARCHAR(500)  NULL,
    destacado    BOOLEAN       NOT NULL DEFAULT FALSE,
    ventas       INT           NOT NULL DEFAULT 0,
    med          VARCHAR(40)   NULL,          -- medida/tamaño, p. ej. "100 ml"
    icono        VARCHAR(20)   NULL,          -- icono placeholder: frasco|tarro|pintalabios|gota
    activo       BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at   DATETIME(6)   NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at   DATETIME(6)   NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT fk_producto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX ix_producto_categoria  ON producto (categoria_id);
CREATE INDEX ix_producto_activo     ON producto (activo);
CREATE INDEX ix_producto_precio     ON producto (precio);
CREATE INDEX ix_producto_created_at ON producto (created_at);
CREATE INDEX ix_producto_ventas     ON producto (ventas);
CREATE INDEX ix_producto_destacado  ON producto (destacado);

-- ----------------------------------------------------------------------------
-- producto_propiedad  (chips / propiedades, relación 1:N)
-- ----------------------------------------------------------------------------
CREATE TABLE producto_propiedad (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    producto_id BIGINT       NOT NULL,
    texto       VARCHAR(120) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_prop_producto FOREIGN KEY (producto_id) REFERENCES producto (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX ix_prop_producto ON producto_propiedad (producto_id);
