# Gloria · Perfumería & Cosmética Árabe

Catálogo online (sin pagos; la venta es por WhatsApp/boca a boca) con diseño
"mármol & oro". Monorepo con **backend** (Spring Boot 4 + MariaDB) y **frontend**
(React 19 + Vite). Esta fase es un _vertical slice_ de solo lectura: BD → API →
página de catálogo.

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

```bash
cd backend
./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
```

Flyway crea el esquema y carga datos de demo ficticios al arrancar; JPA valida
que entidades y esquema concuerdan.

## 3. Frontend (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

Vite hace de proxy de `/api` hacia el backend (`vite.config.js`), así que no hay
CORS en desarrollo. Abre http://localhost:5173.

## API

| Método | Ruta                  | Descripción                                                            |
| ------ | --------------------- | --------------------------------------------------------------------- |
| GET    | `/api/categorias`     | Categorías activas, ordenadas.                                        |
| GET    | `/api/productos`      | Listado paginado. Params: `categoria` (slug), `precioMin`, `precioMax`, `orden` (`precio_asc`\|`precio_desc`\|`mas_vendidos`\|`novedades`), `q`, `page`, `size`. |
| GET    | `/api/productos/{id}` | Detalle (404 si no existe/inactivo).                                  |

## Variables de entorno

| Variable      | Por defecto                                  | Dónde     |
| ------------- | -------------------------------------------- | --------- |
| `DB_URL`      | `jdbc:mariadb://localhost:3306/gloria_catalogo` | backend |
| `DB_USER`     | `gloria`                                     | backend   |
| `DB_PASSWORD` | `gloria`                                     | backend   |
| `SERVER_PORT` | `8080`                                       | backend   |
| `CORS_ORIGIN` | `http://localhost:5173`                      | backend   |
| `VITE_API_URL`| `/api`                                       | frontend  |

## Roadmap (fases siguientes)

Seguridad (Spring Security + JWT), zona de clientes (favoritos), panel de
administración y notificaciones por email. La estructura ya deja los huecos
preparados (ver `SecurityConfig`, props JWT comentadas, rutas `/favoritos` y
`/admin`).
