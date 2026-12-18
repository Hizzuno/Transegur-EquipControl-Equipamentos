@echo off
title EquipControl Backend
cd /d "%~dp0"

echo ============================
echo INICIANDO EQUIPCONTROL
echo ============================
echo.

:: 1) Verifica se o Node.js esta instalado
where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado.
  echo Instale a versao LTS em https://nodejs.org e reabra este arquivo.
  pause
  exit /b 1
)

:: 2) Verifica se existe package.json nesta pasta
if not exist package.json (
  echo [ERRO] package.json nao encontrado em: %cd%
  echo Coloque o INICIAR.bat na mesma pasta do package.json do projeto.
  pause
  exit /b 1
)

:: 3) Instala as dependencias se node_modules ainda nao existir
if not exist node_modules (
  echo Instalando dependencias, aguarde...
  call npm install
  if errorlevel 1 (
    echo [ERRO] Falha no npm install. Veja a mensagem acima.
    pause
    exit /b 1
  )
)

:: 4) Inicia o servidor
echo.
echo Iniciando servidor...
call npm start

echo.
echo Servidor encerrado.
pause
