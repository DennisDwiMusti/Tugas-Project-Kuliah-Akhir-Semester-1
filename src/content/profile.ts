/**
 * Verified profile copy.
 *
 * Every statement here is limited to information that has been confirmed:
 * current enrolment at Universitas Djuanda (semester 1), the January–June 2025
 * PKL at PT Kreasi Sawala Nusantara, and the two public GitHub repositories.
 * Unverified details — start year, grades, courses, internship tasks — are left
 * out rather than filled in.
 */

export interface ProfileFact {
  readonly label: string;
  readonly value: string;
}

export const profile = {
  heroLead:
    "Mahasiswa Ilmu Komputer di Universitas Djuanda, Bogor. Situs ini memuat profil singkat, riwayat pendidikan, pengalaman praktik kerja, dan dua proyek aplikasi web berbasis Laravel.",
  homeAbout:
    "Saat ini saya menempuh semester 1 program studi Ilmu Komputer di Universitas Djuanda. Sebelumnya saya menjalani Praktik Kerja Lapangan di PT Kreasi Sawala Nusantara selama Januari–Juni 2025, dan dua aplikasi web berbasis Laravel yang saya kerjakan terdokumentasi di halaman Proyek.",
  aboutParagraphs: [
    "Saya Dennis Dwi Musti, mahasiswa semester 1 program studi Ilmu Komputer di Universitas Djuanda, Bogor. Situs ini saya pakai untuk merangkum pendidikan, pengalaman, dan proyek yang sedang saya kerjakan.",
    "Pada Januari hingga Juni 2025 saya menjalani Praktik Kerja Lapangan (PKL) di PT Kreasi Sawala Nusantara. Pengalaman tersebut dicatat di halaman Pengalaman sebagai praktik kerja, bukan sebagai posisi kerja tetap.",
    "Proyek yang saya dokumentasikan di sini berupa aplikasi web berbasis Laravel dan PHP: pengelolaan data bioskop beserta penjualan tiket, serta pengelolaan data tiket dan stasiun. Keduanya dipublikasikan di GitHub dengan tautan langsung dari halaman Proyek.",
    "Situs ini dibangun dengan Next.js, React, TypeScript, dan Tailwind CSS. Isinya akan diperbarui ketika ada proyek atau pengalaman baru yang bisa dicantumkan.",
  ],
  facts: [
    { label: "Pendidikan", value: "Ilmu Komputer, Universitas Djuanda" },
    { label: "Semester", value: "Semester 1" },
    { label: "Lokasi", value: "Bogor, Jawa Barat" },
  ],
} as const satisfies {
  heroLead: string;
  homeAbout: string;
  aboutParagraphs: readonly string[];
  facts: readonly ProfileFact[];
};
