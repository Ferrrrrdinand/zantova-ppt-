@echo off
title ZANTOVA Presentation Server (TypeScript)
cls
echo ===================================================
echo     MENJALANKAN SERVER PRESENTASI ZANTOVA (TYPESCRIPT)
echo ===================================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Menggunakan engine Node.js...
    if exist "%~dp0local-server\server.js" (
        node "%~dp0local-server\server.js"
    ) else if exist "%~dp0local-server\server.ts" (
        node "%~dp0local-server\server.ts"
    ) else (
        echo [Error] File server tidak ditemukan di local-server.
    )
) else (
    echo [Info] Node.js tidak terdeteksi di sistem, menggunakan PowerShell Server mandiri...
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
)

pause
