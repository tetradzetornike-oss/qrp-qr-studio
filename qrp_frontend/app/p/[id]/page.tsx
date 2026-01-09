import { qrp_get_product } from "../../../qrp_lib/qrp_api";

export default async function QRPProductPublicPage({ params }: { params: { id: string } }) {
  const data = await qrp_get_product(params.id);

  return (
    <div style={{ border: "1px solid #2a2a2a", borderRadius: 12, padding: 18 }}>
      <div style={{ fontSize: 12, opacity: 0.75 }}>Public Product Page</div>
      <h2 style={{ margin: "8px 0 10px" }}>{data.name}</h2>

      {data.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={data.image_url} alt={data.name} style={{ width: "100%", maxWidth: 520, borderRadius: 12, border: "1px solid #2a2a2a" }} />
      ) : null}

      <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
        {data.price ? <div><b>Price:</b> {data.price}</div> : null}
        {data.sku ? <div><b>SKU:</b> {data.sku}</div> : null}
        {data.note ? <div><b>Note:</b> {data.note}</div> : null}
      </div>

      <div style={{ marginTop: 16, opacity: 0.8 }}>
        ID: <code>{data.id}</code>
      </div>
    </div>
  );
}
