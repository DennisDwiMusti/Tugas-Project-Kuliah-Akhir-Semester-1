import { PageHeader } from "@/components/content/page-header";
import { Timeline } from "@/components/content/timeline";
import { Section } from "@/components/ui/section";
import { educationEntries } from "@/content/education";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pendidikan",
  description:
    "Pendidikan formal Dennis Dwi Musti: program studi Ilmu Komputer di Universitas Djuanda, saat ini semester 1.",
  path: "/pendidikan",
});

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pendidikan"
        title="Pendidikan formal"
        lead="Program studi yang sedang ditempuh saat ini, beserta status semester berjalan."
      />

      <Section>
        <Timeline entries={educationEntries} titleLevel={2} />

        <p className="mt-8 max-w-measure text-body-sm text-ink-subtle">
          Situs ini hanya mencantumkan institusi, program studi, dan semester yang sedang berjalan.
        </p>
      </Section>
    </>
  );
}
