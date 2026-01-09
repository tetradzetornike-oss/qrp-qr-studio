"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

type QRPFormat = "png" | "svg";

export function QRPQrPreview({ payload }: { payload: string }) {
  const [assetUrl, setAssetUrl] = useState<string>("");
  const [format, setFormat] = useState<QRPFormat>("png");
  const [size, setSize] = useState<number>(512);

  const safePayload = useMemo(() => payload?.trim() || "", [payload]);

  useEffect(() => {
    let cancelled = false;

    async function generate() {
      if (!safePayload) {
        setAssetUrl("");
        return;
      }

      const opts = {
        width: size,
        margin: 2,
        errorCorrectionLevel: "M" as const,
        color: {
          dark: "#1e40af", // blue
          light: "#ffffff", // white
        },
      };

      try {
        if (format === "svg") {
          const svg = await QRCode.toString(safePayload, { ...opts, type: "svg" });
          const data = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
          if (!cancelled) setAssetUrl(data);
        } else {
          const png = await QRCode.toDataURL(safePayload, opts);
          if (!cancelled) setAssetUrl(png);
        }
      } catch {
        if (!cancelled) setAssetUrl("");
      }
    }

    generate();
    return () => {
      cancelled = true;
    };
  }, [safePayload, format, size]);

  return (
    <div style={qrp_card}>
      <div style={qrp_title}>QR Preview</div>

      {assetUrl ? (
        <>
          <img
            src={assetUrl}
            alt="QR"
            style={{
              width: 280,
              height: 280,
              borderRadius: 14,
              background: "#fff",
              border: "1px solid #e5e7eb",
            }}
          />

          <div style={qrp_controls}>
            <div style={qrp_block}>
              <div style={qrp_label}>Format</div>
              <select value={format} onChange={(e) => setFormat(e.target.value as QRPFormat)} style={qrp_select}>
                <option value="png">PNG</option>
                <option value="svg">SVG</option>
              </select>
            </div>

            <div style={qrp_block}>
              <div style={qrp_label}>Size</div>
              <select value={size} onChange={(e) => setSize(Number(e.target.value))} style={qrp_select}>
                <option value={256}>256 px</option>
                <option value={512}>512 px</option>
                <option value={1024}>1024 px</option>
              </select>
            </div>
          </div>

          <a href={assetUrl} download={`qrp_qr.${format}`} style={qrp_download}>
            Download {format.toUpperCase()}
          </a>
        </>
      ) : (
        <div style={{ padding: 16, opacity: 0.7 }}>Add content to generate a QR.</div>
      )}
    </div>
  );
}

const qrp_card: React.CSSProperties = {
  background: "#ffffff",
  borderRadius: 18,
  padding: 18,
  border: "1px solid #e5e7eb",
  boxShadow: "0 10px 30px rgba(2, 6, 23, 0.08)",
  textAlign: "center",
};

const qrp_title: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 900,
  color: "#1e40af",
  marginBottom: 10,
};

const qrp_controls: React.CSSProperties = {
  display: "flex",
  gap: 10,
  justifyContent: "center",
  marginTop: 12,
  flexWrap: "wrap",
};

const qrp_block: React.CSSProperties = { display: "grid", gap: 6 };

const qrp_label: React.CSSProperties = { fontSize: 12, color: "#334155", fontWeight: 800 };

const qrp_select: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  background: "#f8fafc",
  outline: "none",
};

const qrp_download: React.CSSProperties = {
  display: "inline-block",
  marginTop: 14,
  padding: "10px 16px",
  background: "#2563eb",
  color: "#fff",
  borderRadius: 12,
  textDecoration: "none",
  fontWeight: 900,
  boxShadow: "0 10px 24px rgba(37, 99, 235, 0.25)",
};
