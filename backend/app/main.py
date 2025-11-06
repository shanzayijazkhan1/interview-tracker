from fastapi import FastAPI, Depends
from typing import List
from sqlmodel import Session, select
from .db import init_db, get_session
from .models import Application

app = FastAPI(title="Interview Tracker API")

@app.on_event("startup")
def startup(): init_db()

@app.get("/apps", response_model=List[Application])
def list_apps(session: Session = Depends(get_session)):
    return session.exec(select(Application)).all()

@app.post("/apps", response_model=Application, status_code=201)
def create_app(item: Application, session: Session = Depends(get_session)):
    session.add(item); session.commit(); session.refresh(item); return item
