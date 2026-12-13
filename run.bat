@echo off
chcp 65001 >nul
title Bengali Wedding Invitation

echo ========================================
echo  Bengali Wedding Invitation - One Click
echo ========================================
echo.

:: Check if node is installed
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js install kora proyojon.
    echo https://nodejs.org/ theke download kore install korun.
    echo.
    pause
    exit /b 1
)

echo [1/3] Dependencies install hochche...
npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install fail hoyeche.
    pause
    exit /b 1
)

echo [2/3] Server start hochche...
start "" http://localhost:5173
npm run dev

pause