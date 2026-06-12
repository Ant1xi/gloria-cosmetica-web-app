# Arquitectura (en 2 minutos)

Monorepo: `backend/` (Spring Boot 4, Java 25, MariaDB, Flyway, Spring Security 7 +
JWT) y `frontend/` (React 19 + Vite, JS, CSS por tokens). Catálogo público +
auth de la admin + panel/almacén (CRUD + subida de imágenes). Sin pagos.

## Backend — organizado por dominio

```
backend/src/main/java/com/gloria/catalogo/
├─ categoria/   # Categoria (árbol parent/children), Repository, Service, Controller, Dto, Mapper
├─ producto/    # Producto (+ Genero/Disponibilidad), ProductoPropiedad(+Repo), Specifications,
│   │           #   Sort, Query, Service, Controller, Dto/DetalleDto (SIN precio), Mapper
│   └─ admin/   # CRUD admin: Controller, Service, AdminProductoDto (CON precio), ProductoRequest, Mapper
├─ auth/        # Usuario, Rol, UsuarioRepository, AppUserDetailsService, AdminSeeder,
│               #   JwtService, JwtAuthFilter, AuthController, LoginRequest, TokenResponse
├─ media/       # MediaController (/api/admin/uploads), MediaStorageService, MediaConfig (/media/**)
├─ appconfig/   # ConfigController (GET /api/config -> whatsappNumber)
└─ common/
   ├─ config/   # SecurityConfig (filter chain + CORS + JWT)
   ├─ web/      # PagedResponse<T> (contrato de página estable)
   └─ error/    # ApiError, NotFoundException, GlobalExceptionHandler, RestAuthEntryPoint(401), RestAccessDeniedHandler(403)
backend/src/main/resources/
├─ application.yml             # datasource/JPA/Flyway/seguridad/media, todo por ${ENV:default} + import local opcional
└─ db/migration/               # V1 init, V2 seed, V3 (árbol + campos + usuario + reseed)
```

Reglas: una responsabilidad por clase, **inyección por constructor**, los
controllers **solo orquestan** (la lógica vive en el service), nunca se exponen
entidades (DTOs en el borde). **`precio` es interno**: solo en la entidad, el
`AdminProductoDto` y los request admin; jamás en un DTO/param/orden público.
Autorización: regla de URL (`/api/admin/** hasRole ADMIN`) + `@PreAuthorize`;
401/403 comparten el `ApiError`. El **CORS lo posee `SecurityConfig`** (la cadena
de seguridad corre antes del dispatcher).

## Frontend — por tipo, componentes pequeños y CSS co-locado

```
frontend/src/
├─ api/         # client.js (axios + token JWT) + categorias/productos/config/auth/admin
├─ context/     # AuthContext (hook) + AuthProvider (token en localStorage)
├─ hooks/       # useProductos, useCategorias, useDestacados, useAdminProductos,
│               #   useConfig, useWhatsApp, useCarousel, useReveal, useMediaQuery…
├─ lib/         # constants (nav/orden/género), whatsapp, authToken, categorias (flatten)
├─ styles/      # tokens.css (variables) · base.css · utilities.css
├─ assets/      # MarbleBackground, SvgDefs (#arco/#crown/#star8), productIcons
├─ components/  # layout/ · sections/ · catalog/ (Badges…) · common/ · admin/  (cada uno con su .css)
└─ pages/       # CatalogPage (público) · admin/ (login + listado + formulario) · stubs
```

Reglas: componentes pequeños y presentacionales; el fetch vive en hooks; **solo
tokens** en el CSS (sin hex sueltos, sin Tailwind). La categoría pública vive en
la URL (`?categoria=`); **sin precio** en el catálogo público (sí en el admin).
El área `/admin` tiene marco propio (`AdminLayout`) y se protege con `RequireAuth`
+ el token JWT que adjunta `api/client.js`.

## Dónde tocar para añadir…

- **Un campo de producto** → migración **nueva** `V4__...sql` (no edites las
  aplicadas) → campo + getter/setter en `Producto` → si es público, en
  `ProductoDto`/`ProductoDetalleDto` + `ProductoMapper`; en admin, en
  `AdminProductoDto`/`ProductoRequest` + `AdminProductoMapper`.
- **Un endpoint público** → método en el `*Controller` (solo orquesta) → método
  en el `*Service` → query en el `*Repository`. Recuerda la regla de orden en
  `SecurityConfig` si va bajo `/api/admin/**`.
- **Un filtro público** → spec en `ProductoSpecifications` → `@RequestParam` en
  `ProductoController` → campo en `ProductoQuery` → ensamblado en `ProductoService`.
- **Un endpoint admin** → en `producto/admin/` (queda protegido por la regla
  `/api/admin/**` + `@PreAuthorize`); request DTO validado + mapper.
- **Subida/tipo de imagen** → `MediaStorageService` (validación por magic bytes,
  carpeta `${app.media.path}` gitignoreada, servida en `/media/**`).
- **Una secreto/variable** → `application.yml` con `${ENV:default}`; el valor
  local va en `backend/application-local.yml` (gitignoreado), nunca en git.
- **Otra zona protegida** → añade el `requestMatcher` en `SecurityConfig` **antes**
  del `GET /api/** permitAll` (gana la primera regla que casa).
