@echo off
echo Starting Car Rental Application...

:: Start Backend
echo Starting Backend...
start cmd /k "cd backend && call .\venv\Scripts\activate && python app.py"

:: Start Frontend
echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo Application started!
echo Frontend: http://localhost:5173
echo Backend: http://127.0.0.1:5000
pause
