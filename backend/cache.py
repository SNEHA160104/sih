import redis
import json
from typing import Optional, List, Dict
from config import settings # <-- FIXED

redis_client = redis.Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    decode_responses=True
)

def get_train_state(train_id: str) -> Optional[Dict]:
    """Fetches real-time state for a single train (Train Control, Safety Monitor)."""
    data = redis_client.get(f"train:{train_id}")
    return json.loads(data) if data else None

def get_all_active_trains() -> List[Dict]:
    """Fetches state for all active trains (Network Overview, AI Input)."""
    keys = redis_client.keys("train:*")
    pipeline = redis_client.pipeline()
    for key in keys:
        pipeline.get(key)
    
    states_raw = pipeline.execute()
    
    states = []
    for data in states_raw:
        if data:
            try:
                states.append(json.loads(data))
            except json.JSONDecodeError:
                continue 
    return states

# --- Data Seeder (For initial testing) ---
def seed_initial_redis_data():
    """Populates Redis with initial state data matching your frontend images."""
    
    trains = [
        {"id": "12002", "name": "Shatabdi Express", "status": "on time", "delay": "0m", "speed": "99.04 km/h"},
        {"id": "12004", "name": "Lucknow Mail", "status": "delayed", "delay": "12m", "speed": "101.37 km/h"},
        {"id": "14006", "name": "Lichchavi Express", "status": "critical", "delay": "45m", "speed": "40.12 km/h"},
        {"id": "12280", "name": "Taj Express", "status": "on time", "delay": "0m", "speed": "88.50 km/h"},
        {"id": "T005", "name": "Sample Train 5", "status": "on time", "delay": "0m", "speed": "90 km/h"},
        {"id": "T006", "name": "Sample Train 6", "status": "delayed", "delay": "5m", "speed": "75 km/h"},
    ]
    
    for train in trains:
        redis_client.set(f"train:{train['id']}", json.dumps(train))
    
    print("Redis seeded with 6 active train states.")
