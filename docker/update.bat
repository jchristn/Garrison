@echo off
REM ==========================================================================
REM update.bat - pull the published Garrison images and recreate the Docker stack.
REM
REM Non-destructive: named volumes (database, worker workspaces) are preserved.
REM compose.yaml names the images (jchristn77/garrison-*:v0.3.0); nothing is built here.
REM First install: run env-secrets.ps1 once so .env holds the keys and passwords.
REM For a destructive reset use docker\factory\reset.bat.
REM ==========================================================================
pushd "%~dp0"
docker compose pull && docker compose down && docker compose up -d && docker ps -a
set "RC=%ERRORLEVEL%"
popd
exit /b %RC%
