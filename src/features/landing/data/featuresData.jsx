import {
  BookOpen,
  Users,
  LayoutDashboard,
  ShoppingBag,
  Search,
  ShieldCheck,
} from "lucide-react";

export const featuresData = [
  {
    title: "Manajemen Buku",
    desc: "Tambah, edit, dan hapus koleksi buku dengan mudah. Lengkap dengan informasi genre, tahun rilis, dan rating.",
    icon: <BookOpen className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
  {
    title: "Manajemen Penulis",
    desc: "Kelola data penulis beserta biodata mereka. Hubungkan setiap buku dengan penulisnya secara otomatis.",
    icon: <Users className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
  {
    title: "Dasbor Analitik",
    desc: "Pantau statistik koleksi, genre populer, dan aktivitas pengguna melalui dasbor yang informatif.",
    icon: <LayoutDashboard className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
  {
    title: "Manajemen Produk",
    desc: "Atur ketersediaan dan stok produk buku dengan sistem pengelolaan yang terintegrasi.",
    icon: <ShoppingBag className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
  {
    title: "Pencarian Cepat",
    desc: "Temukan buku dan penulis dengan cepat menggunakan fitur pencarian yang responsif dan akurat.",
    icon: <Search className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
  {
    title: "Akses Aman",
    desc: "Sistem autentikasi yang andal memastikan hanya admin yang berwenang dapat mengelola data.",
    icon: <ShieldCheck className="w-[18px] h-[18px] text-[#9c7ab8]" />,
  },
];