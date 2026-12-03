import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="py-20 sm:py-28">
        <Eyebrow>Galat 404</Eyebrow>
        <h1 className="mt-6 max-w-measure text-h1 text-balance">
          Halaman yang Anda cari tidak tersedia.
        </h1>
        <p className="mt-4 max-w-measure text-body text-ink-muted text-pretty">
          Tautan mungkin sudah berubah, atau halaman tersebut belum dibuat.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Kembali ke beranda</Button>
        </div>
      </Container>
    </SiteShell>
  );
}
