@echo off
REM Kill all processes listening on a specific port (Windows)
REM Usage: kill-port.bat 1337

if "%1"=="" (
  echo Usage: %0 ^<port^>
  echo Example: %0 1337
  exit /b 1
)

set PORT=%1

echo Finding processes on port %PORT%...

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :%PORT%') do (
  echo Killing process with PID %%a
  taskkill /PID %%a /F
)

echo Done
