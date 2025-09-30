from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.ext.declarative import declarative_base
from config import settings # <-- FIXED

# Engine manages the connection
engine = create_engine(str(settings.DATABASE_URL))

# SessionLocal is used to create individual database sessions
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for all database models
Base = declarative_base()

# Dependency function for FastAPI routes
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Placeholder function for fetching static network data from DB
def get_static_network_data(db: Session):
    """Fetches static data like railway line coordinates, section capacities, etc."""
    return {
        "lines": [
            {"id": "Delhi-Ghaziabad", "color": "blue"},
            # ... and other static data
        ]
    }
