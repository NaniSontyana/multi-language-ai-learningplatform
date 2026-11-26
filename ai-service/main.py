"""
Multilingual AI Learning Platform - AI Service
Main FastAPI Application

This service provides:
1. AI Tutor using RAG (Retrieval-Augmented Generation)
2. Personalized Learning Recommendations
3. Document Indexing for Syllabus Materials
"""

import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Multilingual AI Learning Platform - AI Service",
    description="AI service providing RAG-based tutoring and personalized recommendations",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import and register routers
from app.api import tutor, recommendations, indexing

app.include_router(tutor.router, prefix="", tags=["AI Tutor"])
app.include_router(recommendations.router, prefix="/recommendations", tags=["Recommendations"])
app.include_router(indexing.router, prefix="", tags=["Document Indexing"])


@app.get("/")
async def root():
    return {
        "service": "Multilingual AI Learning Platform - AI Service",
        "version": "1.0.0",
        "status": "running",
        "ai_provider": os.getenv("AI_PROVIDER", "none")
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ai-service"}


if __name__ == "__main__":
    import uvicorn
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8001))
    uvicorn.run("main:app", host=host, port=port, reload=True)
