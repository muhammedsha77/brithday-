@echo off
echo ========================================
echo   Valentine's Day Website Server
echo ========================================
echo.
echo Starting local server...
echo Open http://localhost:8000 in your browser
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8000 2>nul
if errorlevel 1 (
    echo Python not found. Trying PowerShell server...
    powershell -ExecutionPolicy Bypass -File start-server.ps1
)
pause

