"use client";

import { site } from "@/config/site";

/**
 * Last-resort boundary: it replaces the root layout, so global styles are not
 * available and everything is inlined. Colors follow the OS scheme because the
 * user's stored theme cannot reach this document.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest =
    typeof error === "object" && error !== null && "digest" in error
      ? String((error as { digest?: unknown }).digest ?? "")
      : "";

  return (
    <html lang={site.lang}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "1.5rem",
          colorScheme: "light dark",
          backgroundColor: "light-dark(#fcfbf9, #0b0b0c)",
          color: "light-dark(#14130f, #f4f1ea)",
          fontFamily:
            'Geist, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <main style={{ maxWidth: "32rem" }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.6875rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "light-dark(#6f6b63, #86827a)",
            }}
          >
            Galat sistem
          </p>
          <h1
            style={{
              margin: "1.5rem 0 0",
              fontSize: "clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              fontWeight: 600,
            }}
          >
            Aplikasi gagal dimuat.
          </h1>
          <p
            style={{
              margin: "1rem 0 0",
              fontSize: "1rem",
              lineHeight: 1.6,
              color: "light-dark(#57544d, #a8a49c)",
            }}
          >
            Muat ulang halaman untuk mencoba lagi. Jika masalah berlanjut, situs sedang mengalami
            gangguan.
          </p>
          {digest ? (
            <p
              style={{
                margin: "0.75rem 0 0",
                fontSize: "0.8125rem",
                fontFamily: 'Geist Mono, ui-monospace, SFMono-Regular, monospace',
                color: "light-dark(#6f6b63, #86827a)",
              }}
            >
              Kode galat: {digest}
            </p>
          ) : null}
          <div style={{ marginTop: "2.25rem", display: "flex", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                height: "2.75rem",
                padding: "0 1.25rem",
                border: "1px solid transparent",
                borderRadius: "5px",
                backgroundColor: "light-dark(#14130f, #f4f1ea)",
                color: "light-dark(#fcfbf9, #0b0b0c)",
                fontSize: "0.9375rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Coba lagi
            </button>
            {/*
              A plain GET form reloads the document. That is deliberate here: this
              boundary replaces the router tree, so a full navigation is the only
              recovery guaranteed to work.
            */}
            <form action="/" method="get" style={{ margin: 0 }}>
              <button
                type="submit"
                style={{
                  height: "2.75rem",
                  padding: "0 1.25rem",
                  border: "1px solid light-dark(#c9c3b6, #3b3b43)",
                  borderRadius: "5px",
                  backgroundColor: "transparent",
                  color: "light-dark(#14130f, #f4f1ea)",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Ke beranda
              </button>
            </form>
          </div>
        </main>
      </body>
    </html>
  );
}
