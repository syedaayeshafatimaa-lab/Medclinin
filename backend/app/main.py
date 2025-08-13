from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import dashboard

app = FastAPI(title="MeDirect Dashboard API", version="0.1.0")

# Allow all origins for dev; tighten in production
app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)

@app.get("/health")
def health():
	return {"status": "ok"}

app.include_router(dashboard.router, prefix="/api", tags=["dashboard"])