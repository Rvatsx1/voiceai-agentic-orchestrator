# --- Stage 1: build dependencies in an isolated layer ---
FROM python:3.11-slim AS builder

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# --- Stage 2: lightweight runtime image ---
FROM python:3.11-slim

WORKDIR /app

# Copy only the installed packages from the builder stage, not pip's cache/build tools
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH

COPY app ./app
COPY scripts ./scripts

# Cloud Run injects PORT; default to 8080 for local docker run
ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT}"]
