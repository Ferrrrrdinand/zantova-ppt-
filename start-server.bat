@echo off
title ZANTOVA Presentation Server
cls
echo ===================================================
echo     MENJALANKAN SERVER PRESENTASI ZANTOVA
echo ===================================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Menggunakan engine Node.js...
    node server.js
) else (
    echo [Info] Node.js tidak terdeteksi di sistem, menggunakan PowerShell Server mandiri...
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
)

pause
