# Semiosis Kernel Dockerfile
# Python 3.11+ FastAPI application
# This will be configured in Story 0.2

FROM python:3.11-slim

WORKDIR /app

# Placeholder for Story 0.2: Python Kernel Containerization
# This file will be fully implemented in the next story

COPY apps/kernel/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY apps/kernel/ .

CMD ["python", "main.py"]
