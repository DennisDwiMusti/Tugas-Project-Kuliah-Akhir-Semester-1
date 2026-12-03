import { PageHeader } from "@/components/content/page-header";
import { Timeline } from "@/components/content/timeline";
import { Section } from "@/components/ui/section";
import { experienceEntries } from "@/content/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pengalaman",
  description:
    "Praktik Kerja Lapangan (PKL) Dennis Dwi Musti di PT Kreasi Sawala Nusantara, Januari hingga Juni 2025.",
  path: "/pengalaman",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Pengalaman"
        title="Praktik kerja"
        lead="Pengalaman lapangan yang tercatat: praktik kerja lapangan di PT Kreasi Sawala Nusantara selama enam bulan pada 2025."
      />

      <Section>
        <Timeline entries={experienceEntries} titleLevel={2} />

        <p className="mt-8 max-w-measure text-body-sm text-ink-subtle">
          Saat ini hanya praktik kerja di atas yang dicantumkan. Halaman ini diperbarui ketika ada
          pengalaman baru yang dapat didokumentasikan.
        </p>
      </Section>
    </>
  );
}
