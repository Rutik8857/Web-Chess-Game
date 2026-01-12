@echo off
REM Quick Start Script for Chess App

echo.
echo ===================================================
echo     CHESS APP - QUICK START SETUP
echo ===================================================
echo.

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
echo.

REM Check npm
where npm >nul 2>nul
if errorlevel 1 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm is installed
echo.

REM Navigate to backend
cd /d "C:\Users\Admin\Desktop\chess-app\backend"

echo [STEP 1] Installing backend dependencies...
call npm install

if errorlevel 1 (
    echo [ERROR] Backend installation failed!
    pause
    exit /b 1
)

echo [OK] Backend dependencies installed
echo.

REM Navigate to frontend
cd /d "C:\Users\Admin\Desktop\chess-app\frontend"

echo [STEP 2] Installing frontend dependencies...
call npm install

if errorlevel 1 (
    echo [ERROR] Frontend installation failed!
    pause
    exit /b 1
)

echo [OK] Frontend dependencies installed
echo.

echo ===================================================
echo     DEPENDENCIES INSTALLED SUCCESSFULLY!
echo ===================================================
echo.

echo NEXT STEPS:
echo.
echo 1. CREATE DATABASE:
echo    Open MySQL and run commands from SETUP_GUIDE.md
echo.
echo 2. START BACKEND (Terminal 1):
echo    cd C:\Users\Admin\Desktop\chess-app\backend
echo    npm start
echo.
echo 3. START FRONTEND (Terminal 2):
echo    cd C:\Users\Admin\Desktop\chess-app\frontend
echo    npm run dev
echo.
echo 4. OPEN APP:
echo    http://localhost:3000
echo.

pause
