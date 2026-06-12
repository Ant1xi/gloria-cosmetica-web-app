@echo off
setlocal
title Gloria - Backend (Spring Boot)

rem === JDK 25 (el JAVA_HOME por defecto del sistema es el 21 y rompe el arranque) ===
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-25.0.2.10-hotspot"
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo ============================================================
echo   Gloria - Backend (Spring Boot)
echo   JAVA_HOME : %JAVA_HOME%
echo   URL       : http://localhost:8080   (API en /api)
echo ============================================================
echo.

if not exist "%JAVA_HOME%\bin\java.exe" (
  echo [ERROR] No se encuentra el JDK 25 en:
  echo         %JAVA_HOME%
  echo Edita JAVA_HOME en este script con la ruta correcta de tu JDK 25.
  echo.
  echo Pulsa una tecla para cerrar...
  pause >nul
  exit /b 1
)

cd /d "%~dp0backend"
echo Arrancando Spring Boot (Ctrl+C para detener)...
echo.
call mvnw.cmd spring-boot:run

echo.
echo [Backend detenido] Pulsa una tecla para cerrar esta ventana...
pause >nul
endlocal
