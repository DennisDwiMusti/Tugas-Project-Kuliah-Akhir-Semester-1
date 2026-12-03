/**
 * Featured projects.
 *
 * Only the two repositories whose implementation has been verified are listed.
 * Every feature below maps to the repository contents; there are no claims about
 * deployment, users, performance or production use.
 */

export interface ProjectEntry {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly features: readonly string[];
  readonly repository: {
    readonly label: string;
    readonly href: string;
  };
}

export const projects: readonly ProjectEntry[] = [
  {
    id: "sistem-manajemen-bioskop",
    name: "Sistem Manajemen Bioskop dan Penjualan Tiket",
    summary:
      "Aplikasi web berbasis Laravel untuk mengelola data bioskop dan mencatat transaksi pembelian tiket oleh pelanggan.",
    stack: ["Laravel 10", "PHP"],
    features: [
      "Pengelolaan data film dan bioskop",
      "Pengelolaan stok",
      "Transaksi pembelian pelanggan",
      "Pencarian dan paginasi data",
      "Middleware route berdasarkan peran pengguna",
      "Ekspor data ke Excel",
      "Pembuatan struk dan dokumen PDF",
    ],
    repository: {
      label: "Repositori GitHub",
      href: "https://github.com/DennisDwiMusti/Project-Laravel-STS-Kelas-11",
    },
  },
  {
    id: "sistem-manajemen-data-tiket",
    name: "Sistem Manajemen Data Tiket dan Stasiun",
    summary:
      "Aplikasi web berbasis Laravel untuk mengelola data tiket dan data stasiun, dengan akses data yang dipisahkan melalui Repository Pattern.",
    stack: ["Laravel 12", "PHP"],
    features: [
      "Pengelolaan data tiket",
      "Pengelolaan data stasiun",
      "Operasi CRUD (create, read, update, delete)",
      "Repository Pattern untuk akses data",
    ],
    repository: {
      label: "Repositori GitHub",
      href: "https://github.com/DennisDwiMusti/Data-Tiket",
    },
  },
];
