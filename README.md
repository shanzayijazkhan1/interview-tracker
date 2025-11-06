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
