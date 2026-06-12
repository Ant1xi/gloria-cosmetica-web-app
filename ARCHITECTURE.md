# Arquitectura (en 2 minutos)

Monorepo: `backend/` (Spring Boot 4, Java 25, MariaDB, Flyway) y `frontend/`
(React 19 + Vite, JS, CSS por tokens). API REST de solo lectura; el front la
consume vía proxy de Vite. Sin auth ni pagos todavía, pero con los huecos de
seguridad preparados.

## Backend — organizado por dominio

```
backend/src/main/java/com/gloria/catalogo/
├─ categoria/   # Categoria, Repository, Service, Controller, Dto, Mapper
├─ producto/    # Producto, ProductoPropiedad, Repository, Specifications,
│               #   Sort, Query, Service, Controller, Dto, DetalleDto, Mapper
└─ common/
   ├─ config/   # CorsConfig (+ SecurityConfig: hueco de fase 2)
   ├─ web/      # PagedResponse<T> (contrato de página estable)
   └─ error/    # ApiError, NotFoundException, GlobalExceptionHandler
backend/src/main/resources/
├─ application.yml          # datasource/JPA/Flyway/CORS, todo por ${ENV:default}
└─ db/migration/            # V1__init.sql (esquema+índices), V2__seed_demo.sql
```

Reglas: una responsabilidad por clase, **inyección por constructor**, los
controllers **solo orquestan** (la lógica vive en el service), nunca se exponen
entidades (siempre DTOs en el borde).

## Frontend — por tipo, componentes pequeños y CSS co-locado

```
frontend/src/
├─ api/         # client.js (axios) + categorias.js / productos.js
├─ hooks/       # useProductos, useCategorias, useDestacados, useCarousel,
│               #   useReveal, useDebouncedValue, useMediaQuery
├─ lib/         # constants (nav, orden, WhatsApp), format, whatsapp
├─ styles/      # tokens.css (variables) · base.css · utilities.css
├─ assets/      # MarbleBackground, SvgDefs (#arco/#crown/#star8), productIcons
├─ components/  # layout/ · sections/ · catalog/ · common/  (cada uno con su .css)
└─ pages/       # CatalogPage (la principal) + stubs (detalle, favoritos, admin)
```

Reglas: componentes pequeños y presentacionales; el fetch vive en hooks; **solo
tokens** en el CSS (nada de hex sueltos, sin Tailwind). La categoría del catálogo
vive en la URL (`?categoria=`) para que los enlaces del menú la preseleccionen.

## Dónde tocar para añadir…

- **Un campo de producto** → migración nueva `V3__...sql` (no edites las
  aplicadas) → campo en `Producto` → en `ProductoDto`/`ProductoDetalleDto` →
  `ProductoMapper` → consúmelo en `ProductCard.jsx`.
- **Un endpoint** → método en el `*Controller` (solo orquesta) → método en el
  `*Service` → query en el `*Repository`. Añade el cliente en `frontend/src/api/`.
- **Un filtro** → spec en `ProductoSpecifications` → param `@RequestParam` en
  `ProductoController` → cámpo en `ProductoQuery` → control en `FilterBar.jsx` →
  param en `useProductos`.
- **Una sección del front** → componente en `components/sections/` (con su `.css`
  usando tokens) → añádelo a `pages/CatalogPage.jsx`.
- **Seguridad (fase 2)** → rellena `SecurityConfig` y las props JWT comentadas en
  `application.yml`; los `GET /api/**` quedan públicos y se protege lo nuevo.
