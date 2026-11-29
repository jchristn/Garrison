@echo off
rem Deploys Garrison to minikube. See deploy-minikube.sh for details.
rem set MINIKUBE_PROFILE=garrison to use your own minikube profile; minikube start switches the kubectl context to it.
rem set OBSERVABILITY=1 to deploy overlays\minikube-observability (Prometheus, Loki, Tempo, Grafana, Alloy).
setlocal
if "%GARRISON_TAG%"=="" set GARRISON_TAG=v0.3.0
if "%MINIKUBE_CPUS%"=="" set MINIKUBE_CPUS=4
if "%MINIKUBE_MEMORY%"=="" set MINIKUBE_MEMORY=8g
set K8S=%~dp0..
set REPO=%~dp0..\..
set MK=minikube
if not "%MINIKUBE_PROFILE%"=="" set MK=minikube -p %MINIKUBE_PROFILE%
%MK% status >nul 2>&1 || (
  echo [garrison] starting minikube; this switches the current kubectl context to it
  %MK% start --cpus=%MINIKUBE_CPUS% --memory=%MINIKUBE_MEMORY% || exit /b 1
)
if "%SKIP_BUILD%"=="1" goto deploy

call :build jchristn77/garrison-server:%GARRISON_TAG% src/Garrison.Server/Dockerfile "%REPO%" || exit /b 1
call :build jchristn77/garrison-worker:%GARRISON_TAG% src/Garrison.Worker/Dockerfile "%REPO%" || exit /b 1
rem dashboard/Dockerfile needs sdk\js, which the root .dockerignore excludes and minikube image build honors, so the
rem dashboard builds from a staged context holding only what dashboard/Dockerfile.dockerignore lets through.
set STAGE=%TEMP%\garrison-dashboard-%RANDOM%%RANDOM%
mkdir "%STAGE%" || exit /b 1
for %%d in (dashboard app-ui sdk\js) do (
  robocopy "%REPO%\%%d" "%STAGE%\%%d" /E /XD node_modules dist test-results playwright-report .vite /XF *.local /NFL /NDL /NJH /NJS /NP >nul
  if errorlevel 8 (
    echo [garrison] error: could not stage %%d for the dashboard build
    exit /b 1
  )
)
copy /Y "%REPO%\dashboard\Dockerfile.dockerignore" "%STAGE%\.dockerignore" >nul || exit /b 1
call :build jchristn77/garrison-dashboard:%GARRISON_TAG% dashboard/Dockerfile "%STAGE%" || exit /b 1
rmdir /S /Q "%STAGE%"

:deploy
call "%~dp0generate-secrets.bat" || exit /b 1
set OVERLAY=minikube
if "%OBSERVABILITY%"=="1" set OVERLAY=minikube-observability
echo [garrison] applying overlays\%OVERLAY%
rem A finished bootstrap Job cannot be re-applied with a changed pod template; it is idempotent, so it runs again.
kubectl -n garrison delete job garrison-bootstrap --ignore-not-found >nul 2>&1
kubectl apply -k "%K8S%\overlays\%OVERLAY%" || exit /b 1
call "%~dp0wait-rollout.bat" || exit /b 1
for /f %%i in ('%MK% ip') do set IP=%%i
echo [garrison] sign in to tenant default as admin@garrison with GARRISON_ADMIN_PASSWORD (default: password)
echo [garrison] with the Docker driver on Windows the NodePort URLs below are not reachable; run k8s\scripts\port-forward.bat
echo [garrison]   and open http://127.0.0.1:8080 (REST http://127.0.0.1:8700, MCP http://127.0.0.1:8701/mcp)
echo [garrison] dashboard: http://%IP%:30880
echo [garrison] REST API:  http://%IP%:30870
echo [garrison] MCP:       http://%IP%:30871/mcp
if "%OBSERVABILITY%"=="1" echo [garrison] Grafana:   http://%IP%:30300  ^(user admin^)  Prometheus: http://%IP%:30909
echo [garrison] stop the cluster with: %MK% stop   (remove it with delete; docs\KUBERNETES.md)
endlocal
exit /b 0

rem Builds one image into minikube and fails unless it really built: minikube image build can exit 0 when the build
rem fails, so the log is checked for a build error and the image must be in minikube's store afterwards.
:build
set IMAGE=%~1
set LOG=%TEMP%\garrison-build-%RANDOM%%RANDOM%.log
echo [garrison] building %IMAGE%
pushd "%~3"
%MK% image build -t %IMAGE% -f %~2 . > "%LOG%" 2>&1
set BUILD_EXIT=%ERRORLEVEL%
popd
type "%LOG%"
if not "%BUILD_EXIT%"=="0" (
  echo [garrison] error: the build of %IMAGE% failed ^(log: %LOG%^); nothing was applied
  exit /b 1
)
findstr /R /C:"^error: " /C:"failed to solve" "%LOG%" >nul && (
  echo [garrison] error: the build of %IMAGE% failed ^(log: %LOG%^); nothing was applied
  exit /b 1
)
%MK% image ls 2>nul | findstr /C:"%IMAGE%" >nul || (
  echo [garrison] error: %IMAGE% is not in minikube's image store after its build ^(log: %LOG%^); nothing was applied
  exit /b 1
)
del "%LOG%" >nul 2>&1
exit /b 0
