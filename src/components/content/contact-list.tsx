import { ExternalLink } from "@/components/ui/external-link";
import { contactChannels } from "@/content/contact";
import { cn } from "@/lib/cn";

export interface ContactListProps {
  className?: string;
}

const channelLinkClass =
  "inline-flex rounded-xs py-1 text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 ease-out-soft hover:text-accent hover:decoration-accent";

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
            {/* All three channels are plain links, so they share one affordance:
                underlined, padded to a 28px target. */}
            {channel.external ? (
              <ExternalLink href={channel.href} className={channelLinkClass}>
                {channel.value}
              </ExternalLink>
            ) : (
              <a href={channel.href} className={channelLinkClass}>
                {channel.value}
              </a>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
