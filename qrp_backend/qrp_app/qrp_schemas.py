from pydantic import BaseModel, HttpUrl, Field
from typing import Optional

class QRPProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    price: Optional[str] = Field(default=None, max_length=40)
    sku: Optional[str] = Field(default=None, max_length=60)
    note: Optional[str] = Field(default=None, max_length=300)
    image_url: Optional[HttpUrl] = None

class QRPProductOut(BaseModel):
    id: str
    name: str
    price: Optional[str] = None
    sku: Optional[str] = None
    note: Optional[str] = None
    image_url: Optional[str] = None
    created_at: str

class QRPProductCreateResponse(BaseModel):
    id: str
    public_url: str
    qr_payload: str
