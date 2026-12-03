import { FactList } from "@/components/content/fact-list";
import { PageHeader } from "@/components/content/page-header";
import { Section } from "@/components/ui/section";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tentang",
  description:
    "Latar belakang Dennis Dwi Musti, mahasiswa Ilmu Komputer Universitas Djuanda, beserta pendidikan, pengalaman praktik kerja, dan proyek yang sedang dikerjakan.",
  path: "/tentang",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="Profil singkat"
        lead="Mahasiswa Ilmu Komputer di Universitas Djuanda dengan pengalaman praktik kerja lapangan dan dua proyek aplikasi web berbasis Laravel."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
          <div className="space-y-5">
            {profile.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-measure text-body text-ink-muted text-pretty first:text-ink"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h2 className="font-mono text-eyebrow uppercase text-ink-subtle">Ringkasan</h2>
            <FactList facts={profile.facts} className="mt-4" />
          </div>
        </div>
      </Section>
    </>
  );
}
