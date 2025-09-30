from fastapi import APIRouter, HTTPException
# Only importing Dict, as List and Tuple are unused in function signatures
from typing import Dict 

# Removed: 'from config import settings' (not used in this file)
from cache import get_all_active_trains 
from services import run_optimization_engine, safety_engine_validate 
# Removed: 'from database import get_db' (not used in this file)

router = APIRouter()

# --- 1. Network Overview Endpoint ---
@router.get("/network-overview")
def get_network_overview():
    # Fetch real-time state from Redis (Cache)
    active_trains_data = get_all_active_trains()
    
    # Aggregate data for KPIs and Statuses
    active_count = len(active_trains_data)
    on_time_count = sum(1 for t in active_trains_data if t.get('status') == 'on time')

    return {
        "active_trains": active_count,
        "on_time_count": on_time_count,
        "section_status": [
            {"section": "Delhi-Ghaziabad", "occupancy": "2/3", "status": "occupied"},
            {"section": "Ghaziabad-Aligarh", "occupancy": "1/2", "status": "occupied"},
            {"section": "Aligarh-Kanpur", "occupancy": "1/3", "status": "clear"},
            {"section": "Delhi-Mathura", "occupancy": "1/2", "status": "occupied"},
        ],
        "map_data": {}
    }

# --- 2. AI Recommendations Endpoint ---
@router.get("/ai-recommendations")
def get_ai_recommendations():
    current_state = get_all_active_trains()
    recommendations = run_optimization_engine(current_state)
    
    return [
        {
            "train_id": rec["train_id"],
            "type": rec["type"],
            "action": rec["action"],
            "confidence": f"{rec['confidence']}%",
            "delay_reduction": f"Expected: {rec['delay_reduction']} minutes delay reduction",
            "throughput_increase": f"Throughput: +{rec['throughput_increase']}%",
            "reasoning": rec["reasoning"]
        }
        for rec in recommendations
    ]

# --- 3. Apply Recommendation Endpoint (Triggers Safety Check) ---
@router.post("/apply-recommendation/{rec_id}")
def apply_recommendation(rec_id: str, rec_data: Dict):
    is_safe, message = safety_engine_validate(rec_data)
    
    if is_safe:
        return {"status": "success", "message": f"Command for {rec_id} sent to TMS."}
    else:
        raise HTTPException(status_code=400, detail=f"Safety Check Failed: {message}")

# --- 4. Performance Analytics Endpoint ---
@router.get("/performance")
def get_performance_kpis():
    return {
        "on_time_performance": "50.0%",
        "average_delay": "8.9m",
        "network_utilization": "43.8%",
        "throughput_efficiency": "94.2%",
        "total_passengers": "6,130",
        "average_speed": "83.0 km/h",
        "active_trains": 6
    }
