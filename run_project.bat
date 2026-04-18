@echo off
echo ==========================================
echo    ENG-CALENDAR MASTER LAUNCHER
echo ==========================================
echo.
echo [1/3] Killing old processes on ports 3000 and 5000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000') do taskkill /f /pid %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do taskkill /f /pid %%a >nul 2>&1

echo [2/3] Starting Backend Server...
start cmd /k "cd server && npx ts-node src/server.ts"

echo [3/3] Starting Frontend Dashboard...
start cmd /k "cd client && npm run dev"

echo.
echo ==========================================
echo    SYSTEMS ONLINE! Check your browser:
echo    Dashboard: http://localhost:3000
echo    API Health: http://localhost:5000
echo ==========================================
pause
