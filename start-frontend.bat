@echo off
setlocal
title Gloria - Frontend (Vite)

echo ============================================================
echo   Gloria - Frontend (Vite + React)
echo   URL : http://localhost:5173
echo ============================================================
echo.

cd /d "%~dp0frontend"
echo Arrancando Vite dev server (Ctrl+C para detener)...
echo.
call npm run dev

echo.
echo [Frontend detenido] Pulsa una tecla para cerrar esta ventana...
pause >nul
endlocal
