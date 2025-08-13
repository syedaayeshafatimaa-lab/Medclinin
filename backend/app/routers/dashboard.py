from fastapi import APIRouter
from typing import List, Dict, Any

router = APIRouter()

@router.get("/summary")
def get_summary() -> Dict[str, Any]:
	return {
		"users": 1280,
		"active": 312,
		"revenue": 48210.55,
		"conversionRate": 4.2,
	}

@router.get("/items")
def list_items() -> List[Dict[str, Any]]:
	return [
		{"id": 1, "name": "Alpha", "status": "active"},
		{"id": 2, "name": "Beta", "status": "paused"},
		{"id": 3, "name": "Gamma", "status": "active"},
	]