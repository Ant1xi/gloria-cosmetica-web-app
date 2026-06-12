-- Bootstrap para una instalación LOCAL de MariaDB (vía alternativa a Docker).
-- Crea la base de datos y el usuario de la aplicación. Ejecútalo UNA vez como root:
--
--   mariadb -u root -p < backend/sql/bootstrap.sql
--
-- (Con Docker NO hace falta: docker-compose.yml ya crea la BD y el usuario.)
-- La contraseña de aquí es solo para desarrollo local; en cualquier otro entorno
-- usa una contraseña fuerte vía variables de entorno y NO la subas a git.

CREATE DATABASE IF NOT EXISTS gloria_catalogo
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'gloria'@'localhost' IDENTIFIED BY 'gloria';
CREATE USER IF NOT EXISTS 'gloria'@'%'         IDENTIFIED BY 'gloria';

GRANT ALL PRIVILEGES ON gloria_catalogo.* TO 'gloria'@'localhost';
GRANT ALL PRIVILEGES ON gloria_catalogo.* TO 'gloria'@'%';

FLUSH PRIVILEGES;
