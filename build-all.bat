@echo off
setlocal
if "%~1"=="" (
  echo Usage: build-all.bat ^<docker-image-tag^>
  echo Example: build-all.bat v0.3.0
  exit /b 1
)

set "IMAGE_TAG=%~1"
pushd "%~dp0"
call "%~dp0build-server.bat" "%IMAGE_TAG%" || (popd & exit /b 1)
call "%~dp0build-worker.bat" "%IMAGE_TAG%" || (popd & exit /b 1)
call "%~dp0build-dashboard.bat" "%IMAGE_TAG%" || (popd & exit /b 1)
popd

echo.
echo ============================================
echo Garrison Docker build-all completed successfully!
echo.
echo Components built and pushed:
echo   - Garrison Server: jchristn77/garrison-server:%IMAGE_TAG%
echo   - Garrison Server: jchristn77/garrison-server:latest
echo   - Garrison Worker: jchristn77/garrison-worker:%IMAGE_TAG%
echo   - Garrison Worker: jchristn77/garrison-worker:latest
echo   - Garrison Dashboard: jchristn77/garrison-dashboard:%IMAGE_TAG%
echo   - Garrison Dashboard: jchristn77/garrison-dashboard:latest
echo ============================================

endlocal
