import { site } from "@/config/site";

/**
 * Public contact channels. The phone number is intentionally absent; email is the
 * primary channel and the two profile links are the secondary ones.
 */

export interface ContactChannel {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
}

/** Drops the protocol and `www.` so links read as handles instead of full URLs. */
function displayHandle(href: string): string {
  return href.replace(/^https?:\/\/(?:www\.)?/, "").replace(/\/$/, "");
}

export const contactChannels: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  ...site.profiles.map((link) => ({
    id: link.label.toLowerCase(),
    label: link.label,
    value: displayHandle(link.href),
    href: link.href,
    external: true,
  })),
];
