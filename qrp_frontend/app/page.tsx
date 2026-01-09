"use client";

import { useState } from "react";
import { QRPQrPreview } from "../qrp_components/qrp_qr_preview";
import { qrp_create_product } from "../qrp_lib/qrp_api";

type QRPMode = "url" | "text" | "product";

export default function QRPHomePage() {
  const [mode, setMode] = useState<QRPMode>("url");

  // URL/TEXT payload
  const [payload, setPayload] = useState("https://example.com");

  // PRODUCT form
  const [name, setName] = useState("Hoodie");
  const [price, setPrice] = useState("59 GEL");
  const [sku, setSku] = useState("HD-102");
  const [note, setNote] = useState("Custom print available");
  const [imageUrl, setImageUrl] = useState("");

  const [productUrl, setProductUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const activePayload = mode === "product" ? productUrl : payload;

  async function onCreateProduct() {
    setErr("");
    setLoading(true);
    try {
      const res = await qrp_create_product({
        name,
        price,
        sku,
        note,
        image_url: imageUrl || undefined,
      });
      setProductUrl(res.public_url);
    } catch (e: any) {
      setErr(e?.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div style={qrp_header}>
        <div>
          <h1 style={qrp_title}>QRP QR Studio</h1>
          <div style={qrp_subtitle}>QR generator + Product QR (public page)</div>
        </div>
        <div style={qrp_badge}>Docker • Next.js • FastAPI</div>
      </div>

      <div style={qrp_grid}>
        {/* LEFT: FORM */}
        <div style={qrp_formCard}>
          <div style={qrp_tabs}>
            <button onClick={() => setMode("url")} style={qrp_tabBtn(mode === "url")}>
              URL
            </button>
            <button onClick={() => setMode("text")} style={qrp_tabBtn(mode === "text")}>
              Text
            </button>
            <button onClick={() => setMode("product")} style={qrp_tabBtn(mode === "product")}>
              Product
            </button>
          </div>

          {mode !== "product" ? (
            <>
              <label style={qrp_label}>QR Content</label>
              <textarea
                value={payload}
                onChange={(e) => setPayload(e.target.value)}
                rows={5}
                style={qrp_textarea}
                placeholder={mode === "url" ? "https://..." : "Write text..."}
              />

              <div style={qrp_tip}>
                Tip: For Image/GIF/Video QR just paste the direct link here.
              </div>
            </>
          ) : (
            <>
              <label style={qrp_label}>Product name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} style={qrp_input} />

              <div style={qrp_row}>
                <div style={{ flex: 1 }}>
                  <label style={qrp_label}>Price</label>
                  <input value={price} onChange={(e) => setPrice(e.target.value)} style={qrp_input} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={qrp_label}>SKU</label>
                  <input value={sku} onChange={(e) => setSku(e.target.value)} style={qrp_input} />
                </div>
              </div>

              <label style={qrp_label}>Note</label>
              <input value={note} onChange={(e) => setNote(e.target.value)} style={qrp_input} />

              <label style={qrp_label}>Image URL (optional)</label>
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                style={qrp_input}
                placeholder="https://..."
              />

              <div style={qrp_actions}>
                <button onClick={onCreateProduct} disabled={loading} style={qrp_primaryBtn(loading)}>
                  {loading ? "Creating..." : "Create Product QR"}
                </button>

                {productUrl ? (
                  <a href={productUrl} target="_blank" style={qrp_link}>
                    Open public page →
                  </a>
                ) : (
                  <span style={qrp_muted}>Create to generate QR payload</span>
                )}
              </div>

              {err && <div style={qrp_error}>{err}</div>}

              <div style={qrp_tip}>
                This generates a short URL like <code>/p/abc123</code> and QR points to it.
              </div>
            </>
          )}
        </div>

        {/* RIGHT: PREVIEW */}
        <div style={qrp_previewWrap}>
          <QRPQrPreview payload={activePayload} />
          <div style={qrp_payloadLine}>
            Active payload: <code>{activePayload || "(empty)"}</code>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles (Blue/White Theme) ---------- */

const qrp_header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
  flexWrap: "wrap",
  marginBottom: 16,
};

const qrp_title: React.CSSProperties = {
  margin: "6px 0 2px",
  color: "#1e40af",
  letterSpacing: "-0.02em",
};

const qrp_subtitle: React.CSSProperties = {
  color: "#334155",
  marginBottom: 6,
};

const qrp_badge: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 999,
  background: "#eff6ff",
  border: "1px solid #dbeafe",
  color: "#1d4ed8",
  fontWeight: 700,
  fontSize: 12,
};

const qrp_grid: React.CSSProperties = {
  display: "flex",
  gap: 20,
  flexWrap: "wrap",
  alignItems: "flex-start",
};

const qrp_formCard: React.CSSProperties = {
  flex: "1 1 520px",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: 18,
  padding: 18,
  boxShadow: "0 10px 30px rgba(2, 6, 23, 0.06)",
};

const qrp_tabs: React.CSSProperties = {
  display: "flex",
  gap: 10,
  marginBottom: 14,
  flexWrap: "wrap",
};

function qrp_tabBtn(active: boolean): React.CSSProperties {
  return {
    padding: "10px 12px",
    borderRadius: 12,
    border: `1px solid ${active ? "#2563eb" : "#e5e7eb"}`,
    background: active ? "#eff6ff" : "#ffffff",
    color: active ? "#1d4ed8" : "#0f172a",
    cursor: "pointer",
    fontWeight: 800,
  };
}

const qrp_label: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  color: "#334155",
  margin: "10px 0 6px",
  fontWeight: 800,
};

const qrp_input: React.CSSProperties = {
  width: "100%",
  padding: 12,
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  background: "#f8fafc",
  color: "#0f172a",
  outline: "none",
};

const qrp_textarea: React.CSSProperties = {
  width: "100%",
  padding: 12,
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  background: "#f8fafc",
  color: "#0f172a",
  outline: "none",
  resize: "vertical",
};

const qrp_row: React.CSSProperties = { display: "flex", gap: 10 };

const qrp_actions: React.CSSProperties = {
  display: "flex",
  gap: 12,
  alignItems: "center",
  marginTop: 14,
  flexWrap: "wrap",
};

function qrp_primaryBtn(disabled: boolean): React.CSSProperties {
  return {
    padding: "10px 14px",
    borderRadius: 12,
    border: "1px solid #2563eb",
    background: disabled ? "#93c5fd" : "#2563eb",
    color: "#ffffff",
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 900,
    boxShadow: "0 10px 24px rgba(37, 99, 235, 0.25)",
  };
}

const qrp_link: React.CSSProperties = {
  color: "#1d4ed8",
  fontWeight: 800,
  textDecoration: "none",
};

const qrp_muted: React.CSSProperties = {
  color: "#64748b",
  fontSize: 12,
  fontWeight: 700,
};

const qrp_error: React.CSSProperties = {
  marginTop: 10,
  color: "#b91c1c",
  background: "#fef2f2",
  border: "1px solid #fecaca",
  padding: "10px 12px",
  borderRadius: 12,
  fontWeight: 700,
};

const qrp_tip: React.CSSProperties = {
  fontSize: 12,
  color: "#64748b",
  marginTop: 10,
};

const qrp_previewWrap: React.CSSProperties = {
  flex: "0 0 380px",
};

const qrp_payloadLine: React.CSSProperties = {
  fontSize: 12,
  color: "#64748b",
  marginTop: 10,
};
