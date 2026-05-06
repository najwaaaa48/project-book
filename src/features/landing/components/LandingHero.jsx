import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, Sparkles, LayoutDashboard } from "lucide-react";
import LoadingSpinner from "../../../components/loading/LoadingSpinner"

const BookRow = ({ judul, author, genre }) => (
  <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#f3eef8] lp-book-row">
    <div className="w-7 h-9 rounded bg-[#BDA6CE] flex items-center justify-center flex-shrink-0">
      <BookOpen className="w-3 h-3 text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-medium text-[#5c4270] truncate">{judul}</p>
      <p className="text-[10px] text-[#9c84b0]">{author}</p>
    </div>
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#BDA6CE]/30 text-[#7c5c9a] flex-shrink-0">
      {genre}
    </span>
  </div>
);

const LandingHero = ({ bukuTerbaru, loading }) => (
  <section className="relative min-h-[88vh] flex items-center justify-center px-8 py-20 overflow-hidden">
    <div className="absolute inset-0 lp-dot-grid pointer-events-none" />
    <div className="absolute w-[400px] h-[400px] rounded-full bg-[#d4b8e8]/35 blur-[60px] -top-20 -right-14 pointer-events-none lp-orb-float" />
    <div className="absolute w-[300px] h-[300px] rounded-full bg-[#c5a8d8]/35 blur-[60px] bottom-5 -left-10 pointer-events-none lp-orb-float-slow" />
    <div className="absolute w-[200px] h-[200px] rounded-full bg-[#e8d8f4]/35 blur-[60px] top-[40%] left-[40%] pointer-events-none lp-orb-float" />

    <div className="relative z-10 flex flex-col items-center text-center gap-7 max-w-2xl">
      <div className="lp-anim-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#BDA6CE]/40 text-[11px] text-[#7c5c9a] shadow-sm">
        <Sparkles className="w-3 h-3 text-[#BDA6CE]" />
        Sistem Pengelolaan Perpustakaan
      </div>

      <h1 className="lp-anim-2 lp-playfair text-[clamp(36px,6vw,58px)] leading-[1.15] text-[#5c4270]">
        Kelola koleksi buku<br />
        dengan <em className="text-[#9c7ab8] lp-shimmer">lebih mudah</em>
      </h1>

      <p className="lp-anim-3 text-[15px] text-[#9c84b0] leading-[1.75] max-w-[480px] font-light">
        Platform terpadu untuk mengelola buku, penulis, dan pengguna
        perpustakaan dalam satu dasbor yang elegan dan efisien.
      </p>

      <div className="lp-anim-4 flex gap-3 flex-wrap justify-center">
        <Link
          to="/auth/login"
          className="group flex items-center gap-2 px-6 py-3 bg-[#5c4270] hover:bg-[#9c7ab8] text-white text-[13px] font-medium rounded-[10px] transition-all duration-300 hover:-translate-y-px shadow-md hover:shadow-[#BDA6CE]/40 hover:shadow-lg"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          Buka Dashboard
          <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <a
          href="#fitur"
          className="px-6 py-3 bg-white text-[#7c5c9a] border border-[#BDA6CE]/40 hover:border-[#BDA6CE] hover:bg-[#f3eef8] text-[13px] font-medium rounded-[10px] transition-all duration-200"
        >
          Lihat Fitur
        </a>
      </div>

      <div className="lp-anim-5 w-full max-w-[420px] bg-white border border-[#BDA6CE]/25 rounded-2xl p-5 shadow-[0_8px_32px_rgba(156,122,184,0.12)] flex flex-col gap-3">
        <div className="flex items-center justify-between pb-1 border-b border-[#BDA6CE]/10">
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#BDA6CE]" />
            <span className="text-[13px] font-medium text-[#5c4270]">Buku Terbaru</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3f5] text-[#7c5c9a]">
            {loading ? "..." : `${bukuTerbaru.length} buku`}
          </span>
        </div>

        {loading ? (
          <LoadingSpinner fullHeight={false} />
        ) : (
          bukuTerbaru.slice(0, 3).map((b, i) => (
            <BookRow
              key={i}
              judul={b.judul}
              author={b.author?.nama || "—"}
              genre={Array.isArray(b.genre) ? b.genre[0] : b.genre}
            />
          ))
        )}
      </div>
    </div>
  </section>
);

export default LandingHero;