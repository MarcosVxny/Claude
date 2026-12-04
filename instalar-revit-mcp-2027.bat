@echo off
setlocal
set "ANO=2027"
set "ADDINS=%APPDATA%\Autodesk\Revit\Addins\%ANO%"
set "CMDSET=%ADDINS%\revit_mcp_plugin\Commands\RevitMCPCommandSet"

echo ============================================
echo  Instalador revit-mcp para Revit %ANO%
echo ============================================
echo.

rem 1. Node.js
where node >nul 2>&1
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado. Instale a versao 22 LTS em https://nodejs.org/en/download
  goto fim
)
for /f "tokens=1 delims=." %%v in ('node -v') do set "NODEV=%%v"
set "NODEV=%NODEV:v=%"
echo [OK] Node.js versao %NODEV%
if %NODEV% GTR 24 (
  echo [ERRO] Node %NODEV% e novo demais. Desinstale e instale o Node 22 LTS.
  goto fim
)

rem 2. Plugin copiado?
if not exist "%ADDINS%\mcp-servers-for-revit.addin" (
  echo [ERRO] Nao achei %ADDINS%\mcp-servers-for-revit.addin
  echo        Copie o .addin e a pasta revit_mcp_plugin do zip Revit2026 para essa pasta.
  goto fim
)
echo [OK] Plugin encontrado em %ADDINS%

rem 3. Pasta de comandos do ano
if exist "%CMDSET%\%ANO%\RevitMCPCommandSet.dll" (
  echo [OK] Pasta de comandos %ANO% ja existe
) else (
  if not exist "%CMDSET%\2026" (
    echo [ERRO] Nao achei %CMDSET%\2026
    goto fim
  )
  xcopy "%CMDSET%\2026" "%CMDSET%\%ANO%\" /E /I /Y >nul
  echo [OK] Pasta de comandos %ANO% criada
)

rem 4. Claude Code
where claude >nul 2>&1
if errorlevel 1 (
  echo [AVISO] Claude Code nao encontrado. Instale e rode depois:
  echo         claude mcp add mcp-server-for-revit -s user -- cmd /c npx -y mcp-server-for-revit
  goto fim
)
call claude mcp remove mcp-server-for-revit -s user >nul 2>&1
call claude mcp add mcp-server-for-revit -s user -- cmd /c npx -y mcp-server-for-revit
echo [OK] Servidor adicionado ao Claude Code

echo.
echo PRONTO! Agora: abra o Revit, crie um projeto, clique em
echo Complementos ^> Settings ^> Select All ^> Save e depois em Revit MCP Switch.
echo Em seguida rode "claude" e teste: Use a ferramenta say_hello no Revit

:fim
echo.
pause
