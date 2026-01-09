import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, Arial",
          background:
            "linear-gradient(135deg, #effcff 0%, #ffffff 55%, #f8fafc 100%)",
          color: "#0f172a",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: 22 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
