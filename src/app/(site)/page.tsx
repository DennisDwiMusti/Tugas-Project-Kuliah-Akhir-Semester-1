import type { ReactNode } from "react";

import { FactList } from "@/components/content/fact-list";
import { ProjectCard } from "@/components/content/project-card";
import { Timeline } from "@/components/content/timeline";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { educationEntries } from "@/content/education";
import { experienceEntries } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

/** Indexed section block: monospace number column, heading, content. */
function HomeSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-10">
      <p aria-hidden="true" className="font-mono text-eyebrow text-ink-subtle sm:pt-2.5">
        {index}
      </p>
      <div>
        <h2 className="text-h2 text-balance">{title}</h2>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Container className="py-16 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-20">
          <div>
            <Eyebrow>Profil pribadi</Eyebrow>

            <h1 className="mt-6 text-display text-balance">{site.name}</h1>

            <p className="mt-6 max-w-measure text-lead text-ink-muted text-pretty">
              {profile.heroLead}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/proyek">Lihat proyek</Button>
              <Button href="/kontak" variant="secondary">
                Hubungi saya
              </Button>
            </div>
          </div>

          <FactList facts={profile.facts} className="lg:border-t-0" />
        </div>
      </Container>

      <Section>
        <HomeSection index="01" title="Tentang">
          <p className="max-w-measure text-body text-ink-muted text-pretty">{profile.homeAbout}</p>
          <p className="mt-6">
            <ArrowLink href="/tentang">Selengkapnya tentang saya</ArrowLink>
          </p>
        </HomeSection>
      </Section>

      <Section>
        <HomeSection index="02" title="Pengalaman">
          <Timeline entries={experienceEntries} titleLevel={3} />
          <p className="mt-6">
            <ArrowLink href="/pengalaman">Lihat pengalaman</ArrowLink>
          </p>
        </HomeSection>
      </Section>

      <Section>
        <HomeSection index="03" title="Pendidikan">
          <Timeline entries={educationEntries} titleLevel={3} />
          <p className="mt-6">
            <ArrowLink href="/pendidikan">Lihat pendidikan</ArrowLink>
          </p>
        </HomeSection>
      </Section>

      <Section>
        <HomeSection index="04" title="Proyek">
          <div className="space-y-10">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} titleLevel={3} />
            ))}
          </div>
          <p className="mt-10">
            <ArrowLink href="/proyek">Lihat proyek lengkap</ArrowLink>
          </p>
        </HomeSection>
      </Section>

      <Section>
        <HomeSection index="05" title="Kontak">
          <p className="max-w-measure text-body text-ink-muted text-pretty">
            Email adalah saluran utama untuk menghubungi saya. Profil LinkedIn dan GitHub juga dapat
            dibuka langsung.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button href={`mailto:${site.email}`}>Kirim email</Button>
            {site.profiles.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                {link.label}
                <span className="sr-only"> (membuka tab baru)</span>
              </Button>
            ))}
          </div>

          <p className="mt-6">
            <ArrowLink href="/kontak">Halaman kontak</ArrowLink>
          </p>
        </HomeSection>
      </Section>
    </>
  );
}
