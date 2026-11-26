@echo off
title Multilingual AI Learning Platform Launcher
echo ===================================================
echo Starting Multilingual AI Learning Platform Servers
echo ===================================================

echo [1/3] Starting Python AI Microservice on Port 8001...
start "AI Service (FastAPI :8001)" cmd /k "cd /d "%~dp0ai-service" && "C:\Users\nanis\AppData\Local\Python\bin\python.exe" -m uvicorn main:app --host 0.0.0.0 --port 8001"

timeout /t 2 /nobreak >nul

echo [2/3] Starting Spring Boot Backend on Port 8080...
start "Backend (Spring Boot :8080)" cmd /k "set PATH=%PATH%;C:\maven\apache-maven-3.10.2-bin\apache-maven-3.10.2\bin && cd /d "%~dp0backend" && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo [3/3] Starting React Frontend on Port 3000/3001...
start "Frontend (Vite React :3001)" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo ===================================================
echo All 3 servers are starting in separate windows!
echo Open your browser at: http://localhost:3001
echo ===================================================
pause
