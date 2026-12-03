import type { ProjectEntry } from "@/content/projects";
import { ExternalLink } from "@/components/ui/external-link";

export interface ProjectCardProps {
  project: ProjectEntry;
  /** Project name sits under the page heading (2) or a section heading (3). */
  titleLevel?: 2 | 3;
}

/** One project: name, stack, summary, implemented features and repository link. */
export function ProjectCard({ project, titleLevel = 2 }: ProjectCardProps) {
  const Heading = (titleLevel === 2 ? "h2" : "h3") as "h2" | "h3";

  return (
    <article className="border-t border-line pt-7 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <Heading className="text-h3 text-balance">{project.name}</Heading>
        <p className="font-mono text-eyebrow uppercase text-ink-subtle">
          {project.stack.join(" · ")}
        </p>
      </div>

      <p className="mt-3 max-w-measure text-body text-ink-muted text-pretty">{project.summary}</p>

      <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {project.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-body-sm text-ink-muted">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6">
        <ExternalLink
          href={project.repository.href}
          className="text-body-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          {project.repository.label}
          <span className="sr-only"> — {project.name}</span>
        </ExternalLink>
      </p>
    </article>
  );
}
