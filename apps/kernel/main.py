"""
Semiosis Kernel - FastAPI Entry Point

This is the main FastAPI application for the Semiosis Natural Language
Virtual Machine (NLVM) computational kernel.
"""
import sys
from typing import Dict

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Check Python version
if sys.version_info < (3, 11):
    raise RuntimeError("Python 3.11+ is required for Semiosis Kernel")

app = FastAPI(
    title="Semiosis Kernel",
    description="Computational backend for Natural Language Virtual Machine",
    version="0.1.0",
)

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root() -> Dict[str, str]:
    """Health check endpoint."""
    return {
        "status": "ok",
        "service": "semiosis-kernel",
        "version": "0.1.0",
    }


@app.get("/health")
async def health() -> Dict[str, str]:
    """Detailed health check."""
    return {
        "status": "healthy",
        "python_version": f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
    )
