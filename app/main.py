from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.db.base import Base
from app.db.session import engine
from app.models import user  # noqa: F401 (registers the model with Base.metadata)
from app.routers import auth

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Auth API")

app.include_router(auth.router)
app.mount("/ui", StaticFiles(directory="static", html=True), name="ui")


@app.get("/health")
def health_check():
    return {"status": "ok"}
