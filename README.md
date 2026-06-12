# Gloria · Perfumería & Cosmética Árabe

Catálogo online (sin pagos; la venta es por WhatsApp/boca a boca) con diseño
"mármol & oro". Monorepo con **backend** (Spring Boot 4 + MariaDB) y **frontend**
(React 19 + Vite). Incluye catálogo público, **autenticación de la admin (JWT)** y
un **panel/almacén digital** (CRUD de productos + subida de imágenes).

> Arquitectura y "dónde tocar para añadir X": ver [ARCHITECTURE.md](ARCHITECTURE.md).

## Requisitos

- **JDK 25** (Temurin). No hace falta Maven: se usa el Maven Wrapper (`mvnw`).
- **Node 20.19+ / 22.12+** y npm.
- **MariaDB 11** en `localhost:3306` (instalación local **o** Docker; ver abajo).

## 1. Base de datos

Elige **una** vía (no las dos a la vez: comparten el puerto 3306).

**Opción A — Docker (reproducible):**

```bash
docker compose up -d        # crea la BD gloria_catalogo y el usuario gloria
```

**Opción B — MariaDB local:** ejecuta una vez, como root, el bootstrap:

```bash
mariadb -u root -p < backend/sql/bootstrap.sql
```

Ambas crean la BD `gloria_catalogo` y el usuario `gloria` / `gloria` (solo
desarrollo). Las credenciales se pueden sobreescribir por variables de entorno
(ver abajo); **nunca** subas contraseñas reales a git.

## 2. Backend (API en http://localhost:8080)

Antes de arrancar, aporta los **secretos de desarrollo** (admin + JWT). Copia el
ejemplo y rellénalo (el fichero real está gitignoreado):

```bash
cp backend/application-local.example.yml backend/application-local.yml
# edita JWT_SECRET (>=32), ADMIN_EMAIL, ADMIN_PASSWORD...  (o usa variables de entorno)
```

Si falta `JWT_SECRET`, la app no arranca y te dice exactamente qué falta y dónde
ponerlo (sin stacktrace mudo).

```bash
cd backend
./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
```

Flyway crea/actualiza el esquema y carga datos de demo ficticios al arrancar;
JPA valida que entidades y esquema concuerdan; al primer arranque se siembra la
única admin (Gloria) desde `ADMIN_EMAIL`/`ADMIN_PASSWORD`.

## 3. Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

Vite hace de proxy de `/api` hacia el backend (`vite.config.js`), así que no hay
CORS en desarrollo. Abre http://localhost:5173.

## API

**Pública** (sin precio: el precio es interno):

| Método | Ruta                  | Descripción                                                            |
| ------ | --------------------- | --------------------------------------------------------------------- |
| GET    | `/api/categorias`     | Árbol de categorías activas (2 niveles: raíces con `children`).       |
| GET    | `/api/productos`      | Listado paginado. Params: `categoria` (slug raíz incluye sus hojas), `genero` (`HOMBRE\|MUJER\|UNISEX`), `feromonas` (bool), `disponibilidad` (`EN_STOCK\|SIN_STOCK\|BAJO_ENCARGO`), `q`, `orden` (`novedades\|mas_vendidos`), `page`, `size`. |
| GET    | `/api/productos/{id}` | Detalle (404 si no existe/inactivo).                                  |
| GET    | `/api/config`         | `{ whatsappNumber }`.                                                  |

**Auth:**

| Método | Ruta              | Descripción                                  |
| ------ | ----------------- | -------------------------------------------- |
| POST   | `/api/auth/login` | `{ email, password }` → `{ token }` (401 si inválido). |

**Admin** (requiere `Authorization: Bearer <token>` con ROLE_ADMIN; incluye precio):

| Método | Ruta                              | Descripción                                            |
| ------ | --------------------------------- | ------------------------------------------------------ |
| GET    | `/api/admin/productos`            | Todos (incl. inactivos). Filtros `activo`, `disponibilidad`, `liquidacion`, `categoria`, `q`, paginado. |
| GET    | `/api/admin/productos/{id}`       | Detalle admin.                                         |
| POST   | `/api/admin/productos`            | Crear (201).                                           |
| PUT    | `/api/admin/productos/{id}`       | Editar (reemplazo completo).                           |
| PATCH  | `/api/admin/productos/{id}/estado`| Activar/desactivar (`{ activo }`).                     |
| DELETE | `/api/admin/productos/{id}`       | Borrar (204).                                          |
| POST   | `/api/admin/uploads`              | Subida multipart (`file`: png/jpg/webp) → `{ url }`.   |

Las imágenes subidas se sirven en `GET /media/**` (público).

## Variables de entorno

Secretos solo por `backend/application-local.yml` (gitignoreado) o por entorno; **nunca** en git.

| Variable         | Por defecto / ejemplo                            | Dónde    |
| ---------------- | ------------------------------------------------ | -------- |
| `DB_URL`         | `jdbc:mariadb://localhost:3306/gloria_catalogo`  | backend  |
| `DB_USER`        | `gloria`                                         | backend  |
| `DB_PASSWORD`    | `gloria`                                         | backend  |
| `SERVER_PORT`    | `8080`                                           | backend  |
| `CORS_ORIGIN`    | `http://localhost:5173`                          | backend  |
| `JWT_SECRET`     | (requerido, ≥32 caracteres)                      | backend  |
| `JWT_EXP_MIN`    | `240`                                            | backend  |
| `ADMIN_EMAIL`    | p. ej. `gloria@gloria.local`                     | backend  |
| `ADMIN_PASSWORD` | (tu contraseña de admin)                         | backend  |
| `WHATSAPP_NUMBER`| `34619841594`                                    | backend  |
| `MEDIA_PATH`     | `./media`                                        | backend  |
| `VITE_API_URL`   | `/api`                                           | frontend |

## Panel de administración

La admin entra en **`http://localhost:5173/admin/login`** con el `ADMIN_EMAIL` /
`ADMIN_PASSWORD` configurados. Desde ahí gestiona el catálogo (alta/edición,
activar-desactivar, borrar) y sube imágenes. El catálogo público no muestra
precios; el panel sí (uso interno).

## Roadmap

Hecho: catálogo público (fase 1), **auth + panel/almacén admin + subida de
imágenes** (fase 2 backend) y el **frontend de fase 2** (árbol de categorías, sin
precio, badges de disponibilidad/liquidación, filtros género/feromonas en
perfumes, WhatsApp desde `/api/config`, login y panel admin). Pendiente: el
**carrusel 3D de presentación** (coverflow), zona de clientes (favoritos) y
notificaciones por email.
