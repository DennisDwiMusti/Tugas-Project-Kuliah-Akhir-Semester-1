import { ExternalLink } from "@/components/ui/external-link";
import { contactChannels } from "@/content/contact";
import { cn } from "@/lib/cn";

export interface ContactListProps {
  className?: string;
}

/** Email plus public profile links, as label/value rows. */
export function ContactList({ className }: ContactListProps) {
  return (
    <dl className={cn("border-t border-line", className)}>
      {contactChannels.map((channel) => (
        <div
          key={channel.id}
          className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:gap-10"
        >
          <dt className="font-mono text-eyebrow uppercase text-ink-subtle">{channel.label}</dt>
          <dd className="text-body-sm">
            {channel.external ? (
              <ExternalLink
                href={channel.href}
                className="text-ink hover:text-accent"
              >
                {channel.value}
              </ExternalLink>
            ) : (
              <a
                href={channel.href}
                className="rounded-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 ease-out-soft hover:text-accent hover:decoration-accent"
              >
                {channel.value}
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
