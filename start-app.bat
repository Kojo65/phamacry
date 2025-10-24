@echo off
echo Starting Pharmacy Management System...

echo.
echo Make sure you have Node.js installed.
echo If you don't have MongoDB installed, the application will run in mock mode.
echo.

echo Stopping any existing processes on ports 5000 and 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000') do taskkill /PID %%a /F 2>nul
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do taskkill /PID %%a /F 2>nul

timeout /t 2 /nobreak >nul

echo Starting backend server...
cd backend
start "Backend Server" cmd /k "npm run server"

timeout /t 5 /nobreak >nul

echo Starting frontend...
cd ../frontend
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Application started!
echo Backend API available at: http://localhost:5000
echo Frontend available at: http://localhost:3000 (or next available port)
echo.
echo Press any key to exit this window...
pause >nul