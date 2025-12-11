#!/bin/bash

# Kill all processes listening on a specific port
# Usage: ./kill-port.sh 1337

if [ -z "$1" ]; then
  echo "Usage: $0 <port>"
  echo "Example: $0 1337"
  exit 1
fi

PORT=$1

echo "Finding processes on port $PORT..."

# For Linux/Mac
if command -v lsof &> /dev/null; then
  PIDS=$(lsof -ti:$PORT)
  if [ -z "$PIDS" ]; then
    echo "No process found on port $PORT"
    exit 0
  fi
  echo "Killing processes: $PIDS"
  kill -9 $PIDS
  echo "Processes killed successfully"
  exit 0
fi

# For Windows (Git Bash/MinGW)
if command -v taskkill &> /dev/null; then
  echo "Attempting to kill process on port $PORT..."
  # Extract PID from netstat and kill it
  PID=$(netstat -ano | grep ":$PORT" | awk '{print $5}' | head -1)
  if [ -n "$PID" ] && [ "$PID" != "PID" ]; then
    echo "Killing PID: $PID"
    taskkill /pid $PID /f
    echo "Process killed successfully"
  else
    echo "No process found on port $PORT"
  fi
  exit 0
fi

echo "Error: lsof or taskkill command not found"
exit 1
