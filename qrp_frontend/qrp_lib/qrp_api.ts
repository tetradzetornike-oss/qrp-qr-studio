export const QRP_API_BASE = process.env.QRP_API_BASE || "http://localhost:8012";

export type QRPProductCreate = {
  name: string;
  price?: string;
  sku?: string;
  note?: string;
  image_url?: string;
};

export async function qrp_create_product(data: QRPProductCreate) {
  const url = new URL(`${QRP_API_BASE}/qrp/api/products`);
  url.searchParams.set("public_base", "http://localhost:3012");

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.detail || `HTTP ${res.status}`);
  }
  return res.json() as Promise<{ id: string; public_url: string; qr_payload: string }>;
}

export async function qrp_get_product(id: string) {
  const res = await fetch(`${QRP_API_BASE}/qrp/api/products/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<{
    id: string; name: string; price?: string; sku?: string; note?: string; image_url?: string;
  }>;
}
