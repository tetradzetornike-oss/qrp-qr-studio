FROM python:3.12-slim

WORKDIR /app
COPY qrp_requirements.txt .
RUN pip install --no-cache-dir -r qrp_requirements.txt

COPY . .
EXPOSE 8012

CMD ["uvicorn", "qrp_main:app", "--host", "0.0.0.0", "--port", "8012"]
