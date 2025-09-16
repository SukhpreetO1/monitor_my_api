from fastapi import FastAPI
from .routes import router as api_router

# Initialize FastAPI app (like `const app = express()` in Node.js)
app = FastAPI(title="MonitorMyAPI Service")

# Include all routes from routes.py under the /api prefix
app.include_router(api_router, prefix="/api")

# To run the project = uvicorn main:app --reload
