/**
 * Central site configuration.
 *
 * Identity, metadata, navigation, public profiles and the canonical URL live
 * here so layouts, pages and metadata exports share one source of truth.
 * Long-form page copy lives in `src/content/`.
 */

export interface NavigationItem {
  /** Visible label. Indonesian is the primary site language. */
  readonly label: string;
  /** Target route. */
  readonly href: string;
  /** One-line summary used by the mobile menu. */
  readonly summary: string;
}

export interface ProfileLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly title: string;
  readonly description: string;
  /** BCP 47 tag for `<html lang>`. */
  readonly lang: string;
  /** Open Graph locale. */
  readonly locale: string;
  /** Canonical origin, without a trailing slash. */
  readonly url: string;
  readonly role: string;
  readonly location: string;
  /** Public contact address. The phone number is deliberately not part of the site. */
  readonly email: string;
  readonly keywords: readonly string[];
  readonly navigation: readonly NavigationItem[];
  readonly profiles: readonly ProfileLink[];
}

const LOCAL_FALLBACK_URL = "http://localhost:3000";

/**
 * The production domain has not been established yet, so it is supplied through
 * `NEXT_PUBLIC_SITE_URL` (see `.env.example`). The localhost fallback keeps
 * `metadataBase`, canonical URLs and the sitemap valid during development.
 */
function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return LOCAL_FALLBACK_URL;

  try {
    return new URL(configured).origin;
  } catch {
    return LOCAL_FALLBACK_URL;
  }
}

export const site = {
  name: "Dennis Dwi Musti",
  shortName: "Dennis Dwi Musti",
  title: "Dennis Dwi Musti — Mahasiswa Ilmu Komputer",
  description:
    "Profil pribadi Dennis Dwi Musti, mahasiswa Ilmu Komputer di Universitas Djuanda, Bogor. Memuat riwayat pendidikan, pengalaman praktik kerja lapangan, dan dua proyek aplikasi web berbasis Laravel.",
  lang: "id",
  locale: "id_ID",
  url: resolveSiteUrl(),
  role: "Mahasiswa Ilmu Komputer",
  location: "Bogor, Jawa Barat, Indonesia",
  email: "dennisdwi18@gmail.com",
  keywords: [
    "Dennis Dwi Musti",
    "mahasiswa Ilmu Komputer",
    "Universitas Djuanda",
    "portofolio",
    "Laravel",
    "PHP",
    "Next.js",
  ],
  navigation: [
    { label: "Beranda", href: "/", summary: "Ringkasan profil, pendidikan, dan proyek." },
    {
      label: "Tentang",
      href: "/tentang",
      summary: "Latar belakang singkat dan ringkasan profil.",
    },
    {
      label: "Pengalaman",
      href: "/pengalaman",
      summary: "Praktik kerja lapangan di PT Kreasi Sawala Nusantara.",
    },
    {
      label: "Pendidikan",
      href: "/pendidikan",
      summary: "Program studi Ilmu Komputer di Universitas Djuanda.",
    },
    {
      label: "Proyek",
      href: "/proyek",
      summary: "Dua aplikasi web berbasis Laravel beserta repositorinya.",
    },
    { label: "Kontak", href: "/kontak", summary: "Email, LinkedIn, dan GitHub." },
  ],
  profiles: [
    { label: "GitHub", href: "https://github.com/DennisDwiMusti" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dennis-dwi-musti/" },
  ],
} as const satisfies SiteConfig;
