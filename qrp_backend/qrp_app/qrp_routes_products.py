import secrets
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Query
from .qrp_db import qrp_conn
from .qrp_schemas import QRPProductCreate, QRPProductOut, QRPProductCreateResponse

qrp_router_products = APIRouter(tags=["products"])

def _qrp_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()

@qrp_router_products.post("/products", response_model=QRPProductCreateResponse)
def qrp_create_product(payload: QRPProductCreate, public_base: str = Query(default="http://localhost:3012")):
    qrp_id = secrets.token_urlsafe(6)  # short id
    created_at = _qrp_now_iso()
    with qrp_conn() as conn:
        try:
            conn.execute(
                """
                INSERT INTO qrp_products (id, name, price, sku, note, image_url, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    qrp_id,
                    payload.name,
                    payload.price,
                    payload.sku,
                    payload.note,
                    str(payload.image_url) if payload.image_url else None,
                    created_at,
                ),
            )
            conn.commit()
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"DB error: {e}")

    public_url = f"{public_base.rstrip('/')}/p/{qrp_id}"
    return QRPProductCreateResponse(id=qrp_id, public_url=public_url, qr_payload=public_url)

@qrp_router_products.get("/products/{qrp_id}", response_model=QRPProductOut)
def qrp_get_product(qrp_id: str):
    with qrp_conn() as conn:
        cur = conn.execute(
            "SELECT id, name, price, sku, note, image_url, created_at FROM qrp_products WHERE id=?",
            (qrp_id,),
        )
        row = cur.fetchone()

    if not row:
        raise HTTPException(status_code=404, detail="Product not found")

    return QRPProductOut(
        id=row[0],
        name=row[1],
        price=row[2],
        sku=row[3],
        note=row[4],
        image_url=row[5],
        created_at=row[6],
    )
