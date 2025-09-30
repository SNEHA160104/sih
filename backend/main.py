from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path
from starlette.responses import FileResponse
from starlette.exceptions import HTTPException as StarletteHTTPException
from fastapi.exceptions import HTTPException as FastAPIHTTPException

from routers import router as api_router
from config import settings
from cache import seed_initial_redis_data # Import the seeder function

# 1. Define the base FastAPI app instance
app = FastAPI(
    title="Railway Traffic Control System (SIH-ZEN-Z)",
    version="1.0.0",
)

# --- Application Startup Event ---
@app.on_event("startup")
def on_startup():
    """Seeds Redis with initial train data when the application starts."""
    try:
        seed_initial_redis_data()
        print("✅ Backend initialized and Redis seeded successfully.")
    except Exception as e:
        # NOTE: When deploying, this will often fail if Redis isn't running or configured.
        print(f"❌ Failed to connect to Redis/seed data: {e}. Check if Redis server is running.")

# --- CORS Configuration ---
# NOTE: For deployment, we use "*" (wildcard) to allow the host domain 
# where the application is deployed (e.g., your Render domain).
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Include all API routers first
# Requests matching this prefix (settings.API_V1_STR) will go to your API logic.
app.include_router(api_router, prefix=settings.API_V1_STR)

# --- Frontend SPA Serving Configuration ---

# 3. Define the path to your built frontend directory
# This path is relative to the root project folder (one level up from BACKEND/).
FRONTEND_DIR = Path(__file__).parent.parent / "PROJECT" / "dist"
INDEX_FILE_PATH = FRONTEND_DIR / "index.html"

# 4. Mount the StaticFiles app AFTER all API routes
# This serves the bundled assets (JS, CSS, images) from the 'dist' folder.
# We mount it to "/" to catch all requests not handled by the API.
app.mount(
    "/",
    StaticFiles(directory=FRONTEND_DIR, html=True),
    name="static_files",
)

# 5. Catch-all for Client-Side Routing (SPA Fallback)
@app.exception_handler(404)
async def custom_404_handler(request: Request, exc: Exception):
    # Check if the exception is a 404 (from API or internal Starlette lookup)
    is_404 = (
        isinstance(exc, (StarletteHTTPException, FastAPIHTTPException)) and exc.status_code == 404
    ) or isinstance(exc, StarletteHTTPException) 

    # If the request path starts with the API prefix, return a standard JSON 404
    if str(request.url.path).startswith(settings.API_V1_STR):
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=404, content={"detail": "API Endpoint Not Found"})
    
    # For all other 404s (which should be client-side routes), serve the index.html
    if is_404 and INDEX_FILE_PATH.exists():
        return FileResponse(INDEX_FILE_PATH)
    
    # Fallback to a standard 404 if the index file is missing
    from fastapi.responses import JSONResponse
    return JSONResponse(status_code=404, content={"detail": "Not Found and index.html is missing"})
