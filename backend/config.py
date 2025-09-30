import os
# BaseSettings is now imported from pydantic_settings, resolving the error.
from pydantic_settings import BaseSettings 
from pydantic import PostgresDsn # PostgresDsn remains in pydantic
from dotenv import load_dotenv

load_dotenv() # Load variables from .env file

class Settings(BaseSettings):
    # Database (PostgreSQL)
    # The Dsn type ensures the URL format is correct.
    DATABASE_URL: PostgresDsn = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/rail_db")
    
    # Cache (Redis)
    REDIS_HOST: str = os.getenv("REDIS_HOST", "localhost")
    REDIS_PORT: int = os.getenv("REDIS_PORT", 6379)
    
    # API Settings
    API_V1_STR: str = os.getenv("API_V1_STR", "/api/v1")

    class Config:
        # Pydantic configuration settings if needed (no change here)
        pass

settings = Settings()
