# Luxe Ride - Car Rental Application

This is a full-stack car rental application with a Flask backend and a React (Vite) frontend.

## Prerequisites

- Python 3.x
- Node.js & npm

## Setup & Run Instructions

### 1. Backend (Flask)

Open a terminal in the `backend` directory:
```bash
cd backend
```

**Create and Activate Virtual Environment:**
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate
```

**Install Dependencies:**
```bash
pip install -r requirements.txt
```

**Seed Database (First time only):**
```bash
python seed.py
```

**Run the Server:**
```bash
python app.py
```
The backend will run on `http://127.0.0.1:5000`.

### 2. Frontend (React + Vite)

Open a NEW terminal in the `frontend` directory:
```bash
cd frontend
```

**Install Dependencies:**
*(Note: If you encounter PowerShell script errors on Windows, try using Command Prompt or prefix with `cmd /c`)*
```bash
npm install
```

**Run Development Server:**
```bash
npm run dev
```
The frontend will run on `http://localhost:5173`.

## Verify
Open your browser and navigate to `http://localhost:5173`.
