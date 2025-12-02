FROM node:20-slim AS frontend
WORKDIR /app

# Install frontend dependencies
COPY package*.json ./
RUN npm ci

# Build the React app (outputs to /app/static)
COPY . .
RUN npm run build


FROM python:3.11-slim AS backend
WORKDIR /app

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend and built frontend assets
COPY server.py .
COPY index.html .
COPY --from=frontend /app/static ./static

ENV PYTHONUNBUFFERED=1 \
    PORT=8080

EXPOSE 8080

CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8080"]
