/**
 * Education history.
 *
 * Only the current enrolment is known: Universitas Djuanda, Ilmu Komputer,
 * semester 1. Start year, expected graduation, grades and coursework have not
 * been provided, so they are not displayed.
 */

export interface EducationEntry {
  readonly id: string;
  readonly period: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly badge?: string;
}

export const educationEntries: readonly EducationEntry[] = [
  {
    id: "universitas-djuanda",
    period: "Sedang berjalan",
    title: "Universitas Djuanda",
    subtitle: "S1 Ilmu Komputer",
    description:
      "Menempuh pendidikan sarjana pada program studi Ilmu Komputer. Saat ini berada di semester 1.",
    badge: "Semester 1",
  },
];
