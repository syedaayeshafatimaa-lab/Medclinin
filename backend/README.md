# MeDirect Dashboard Backend

## Quickstart

- Create venv (optional): `python -m venv .venv && source .venv/bin/activate`
- Install: `pip install -r requirements.txt`
- Run dev: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`

## Endpoints
- `GET /health`
- `GET /api/summary`
- `GET /api/items`