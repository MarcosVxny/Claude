@echo off
cd /d "%~dp0"
if not exist "%~dp0aplicar.ps1" (
  echo Extraia o zip inteiro para uma pasta antes de abrir este arquivo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0aplicar.ps1" -Desfazer
echo.
pause
