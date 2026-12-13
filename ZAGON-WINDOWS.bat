@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Namesti Node.js 22 LTS z nodejs.org & pause & exit /b 1)
call npm install
if errorlevel 1 (pause & exit /b 1)
call npm run build
if errorlevel 1 (pause & exit /b 1)
start "" http://localhost:4200
call npm start
pause
