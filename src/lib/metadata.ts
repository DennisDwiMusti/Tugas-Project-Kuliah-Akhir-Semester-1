import type { Metadata } from "next";

import { site } from "@/config/site";

interface PageMetadataInput {
  /** Page title without the site-name suffix added by the root title template. */
  readonly title: string;
  readonly description: string;
  /** Route path, for example "/proyek". */
  readonly path: string;
}

/**
 * Metadata for a content page.
 *
 * Next.js replaces top-level metadata fields rather than merging them, so
 * `openGraph` and `twitter` are written out in full here instead of relying on
 * the root layout defaults. `canonical` is an absolute path, resolved against
 * `metadataBase`, so `NEXT_PUBLIC_SITE_URL` stays the only origin setting.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const socialTitle = `${title} — ${site.shortName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.shortName,
      title: socialTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}
