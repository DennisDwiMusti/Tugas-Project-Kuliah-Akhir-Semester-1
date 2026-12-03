/**
 * Work experience history.
 *
 * The January–June 2025 PT Kreasi Sawala Nusantara placement was a PKL
 * (Praktik Kerja Lapangan), not permanent employment. Responsibilities and
 * achievements were never documented, so none are described here.
 */

export interface ExperienceEntry {
  readonly id: string;
  readonly period: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly note: string;
}

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "pkl-kreasi-sawala-nusantara",
    period: "Januari — Juni 2025",
    title: "Praktik Kerja Lapangan (PKL)",
    subtitle: "PT Kreasi Sawala Nusantara",
    description:
      "Praktik kerja lapangan selama enam bulan, dijalani sebagai bagian dari pendidikan dan bukan sebagai posisi kerja tetap.",
    note: "Rincian tugas dan pencapaian tidak dicantumkan pada situs ini.",
  },
];
