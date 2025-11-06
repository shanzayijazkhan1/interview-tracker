from typing import Optional
from sqlmodel import SQLModel, Field

class Application(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    company: str
    role: str
    stage: str  # applied, recruiter, phone, onsite, offer
    next_action: str = ""
