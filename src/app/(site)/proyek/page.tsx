import { PageHeader } from "@/components/content/page-header";
import { ProjectCard } from "@/components/content/project-card";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Proyek",
  description:
    "Dua proyek aplikasi web berbasis Laravel: sistem manajemen bioskop dan penjualan tiket, serta sistem manajemen data tiket dan stasiun.",
  path: "/proyek",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proyek"
        title="Proyek terpilih"
        lead="Dua aplikasi web berbasis Laravel yang dipublikasikan di GitHub, lengkap dengan tautan repositorinya."
      />

      <Section>
        <p className="max-w-measure border-l-2 border-accent pl-4 text-body-sm text-ink-muted">
          Keduanya dikerjakan dalam konteks pembelajaran dan bukan aplikasi produksi. Tidak ada data
          pengguna, metrik, atau tautan demo yang diklaim di halaman ini.
        </p>

        <div className="mt-12 space-y-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} titleLevel={2} />
          ))}
        </div>
      </Section>
    </>
  );
}
