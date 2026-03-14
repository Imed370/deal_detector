FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no_cache_dir --upgrade pip
RUN pip install --no_cache dir -r requirements.txt

COPY . .

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${API_PORT}"]