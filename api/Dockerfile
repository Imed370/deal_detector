FROM node:22 AS frontend

WORKDIR /app

COPY /dashboard .

RUN npm install && npm run build

FROM python:3.11-slim

WORKDIR /app
ENV PYTHONPATH=/app

COPY requirements.txt .

RUN pip install --upgrade pip
RUN pip install -r requirements.txt

COPY . .

COPY --from=frontend /app/dist ./dist

CMD ["sh", "-c", "uvicorn backend.src.main:app --host 0.0.0.0 --port ${API_PORT}"]