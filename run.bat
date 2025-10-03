@echo off
echo ========================================
echo   DASA Supply Visibility Web App
echo =======================================>
echo.
echo Iniciando servidor web...
echo.
echo Aguarde alguns segundos...
echo.

cd /d "%~dp0"
http-server . -p 4000 -c-1

pause
