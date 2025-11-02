# Sweet Shop Management System

## Overview
Full-stack application for managing sweets: register/login users, add/update/delete sweets, purchase, restock. Built with FastAPI (backend) and React (frontend).

## Setup (Local with SQLite quick-start)
1. Backend:
   - cd backend
   - pip install -r requirements.txt
   - python -m uvicorn app.main:app --reload
2. Frontend:
   - cd frontend
   - npm install
   - npm run dev

API will run at http://localhost:8000 and frontend at http://localhost:5173

## Running tests
- cd backend
- pytest -q

## My AI Usage
I used ChatGPT to help scaffold the FastAPI backend and generate test cases.
I manually refined all endpoint logic, models, and validation.
AI helped me debug JWT authentication and frontend React routing.

