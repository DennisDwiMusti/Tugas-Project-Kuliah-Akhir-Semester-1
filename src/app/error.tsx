"use client";

import { useEffect } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Route error boundary. It replaces everything below the root layout, so it
 * renders the public chrome itself to keep the page coherent.
 */
// Named `RouteError` because a component called `Error` shadows the global
// Error constructor inside this module.
export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    typeof error === "object" && error !== null && "digest" in error
      ? String((error as { digest?: unknown }).digest ?? "")
      : "";

  const message =
    error instanceof Error && process.env.NODE_ENV !== "production" ? error.message : "";

  return (
    <SiteShell>
      <Container className="py-20 sm:py-28">
        <Eyebrow>Galat</Eyebrow>
        <h1 className="mt-6 max-w-measure text-h1 text-balance">
          Terjadi kesalahan saat memuat halaman ini.
        </h1>
        <p className="mt-4 max-w-measure text-body text-ink-muted text-pretty">
          Silakan coba lagi. Jika masalah berlanjut, kembali ke beranda dan ulangi navigasi.
        </p>

        {message ? (
          <p className="mt-6 max-w-measure font-mono text-caption text-ink-subtle">{message}</p>
        ) : null}

        {digest ? (
          <p className="mt-2 font-mono text-caption text-ink-subtle">Kode galat: {digest}</p>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-3">
          <Button onClick={() => retry()}>Coba lagi</Button>
          <Button href="/" variant="secondary">
            Kembali ke beranda
          </Button>
        </div>
      </Container>
    </SiteShell>
  );
}
