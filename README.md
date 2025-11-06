# Interview Tracker (FastAPI + React + SQLModel)

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![Tests](https://img.shields.io/badge/tests-pytest-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)


Track roles, stages, next actions, and notes. REST API + React UI.

## Run backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
## Run frontend
```bash
cd frontend
npm install
npm run dev
```


“I built an Interview Tracker to help organize job applications and track progress across different stages like applied, HR screen, technical rounds, and offer. The backend is built with FastAPI and uses SQLModel/SQLite to store applications, job details, statuses, deadlines, and notes. I exposed REST APIs for CRUD operations, filtering by company or status, and sorting by deadlines.

On the frontend, I built a React dashboard that fetches data from the API and displays cards, status chips, and a simple progress view. It also includes a form for quickly adding new applications and editing existing ones. This project highlights my ability to build full-stack apps, design a clean API, integrate frontend and backend, and structure persistent data—all skills directly relevant to software engineering roles.”
