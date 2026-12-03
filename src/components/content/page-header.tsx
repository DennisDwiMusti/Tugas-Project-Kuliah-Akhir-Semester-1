import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
}

/** Heading block shared by the content pages, above the first hairline rule. */
export function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  return (
    <Container className="py-16 sm:py-20 lg:py-24">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-6 max-w-[26ch] text-h1 text-balance">{title}</h1>
      <p className="mt-5 max-w-measure text-lead text-ink-muted text-pretty">{lead}</p>
    </Container>
  );
}
