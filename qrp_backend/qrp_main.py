from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from qrp_app.qrp_config import qrp_settings
from qrp_app.qrp_db import qrp_init_db
from qrp_app.qrp_routes_products import qrp_router_products

app = FastAPI(title="QRP QR Studio API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=qrp_settings.QRP_ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def _qrp_startup():
    qrp_init_db()

@app.get("/qrp/health")
def qrp_health():
    return {"ok": True}

app.include_router(qrp_router_products, prefix="/qrp/api")
