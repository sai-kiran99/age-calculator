@echo off
title Age Calculator Local Server
echo.
echo ============================================
echo   Age Calculator - Local Server
echo ============================================
echo.
echo Starting server on http://localhost:8080
echo Press Ctrl+C to stop the server
echo.

python -m http.server 8080

pause