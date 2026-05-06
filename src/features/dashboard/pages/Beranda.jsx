import { Link } from "react-router-dom";
import { useBeranda } from "../hooks/useBeranda";
import LoadingSpinner from "../../../components/loading/LoadingSpinner";
import {
  IconBuku,
  IconBukuSmall,
  IconProduk,
  IconUser,
} from "../components/Icon";

const Beranda = () => {
  const { loading, error, stats, genre, bukuTerbaru } = useBeranda();

  const statCards = [
    {
      label: "Total Buku",
      value: loading ? "..." : stats.totalBuku.toLocaleString("id-ID"),
      icon: <IconBuku />,
    },
    {
      label: "Total Pengguna",
      value: loading ? "..." : stats.totalPengguna.toLocaleString("id-ID"),
      icon: <IconUser />,
    },
    {
      label: "Total Penulis",
      value: loading ? "..." : stats.totalPenulis.toLocaleString("id-ID"),
      icon: <IconUser />,
    },
    {
      label: "Total Produk",
      value: loading ? "..." : stats.totalProduk.toLocaleString("id-ID"),
      icon: <IconProduk />,
    },
  ];

  return (
    <div className="sm:ml-56 min-h-screen bg-[#f7f4fa] p-5 font-sans flex flex-col gap-4">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statCards.map((s, i) => (
          <div
            key={i}
            className="bg-white border border-[#BDA6CE]/20 rounded-xl p-4"
          >
            <div className="w-8 h-8 rounded-lg bg-[#f3eef8] flex items-center justify-center mb-3">
              {s.icon}
            </div>
            <p className="text-xl font-medium text-[#5c4270]">{s.value}</p>
            <p className="text-[11px] text-[#9c84b0] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Genre + Buku Terbaru */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Genre populer */}
        <div className="bg-white border border-[#BDA6CE]/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-[#5c4270]">
              Genre populer
            </h2>
            <Link
              to="/buku"
              className="text-[11px] text-[#BDA6CE] hover:text-[#9c7ab8] cursor-pointer transition-colors"
            >
              Lihat semua
            </Link>
          </div>
          <div className="flex flex-col gap-2.5">
            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <p className="text-[11px] text-red-400 text-center py-2">
                Gagal memuat data genre.
              </p>
            ) : genre.length === 0 ? (
              <p className="text-[11px] text-[#9c84b0] text-center py-2">
                Belum ada data genre.
              </p>
            ) : (
              genre.map((g, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs text-[#5c4270] w-16 flex-shrink-0">
                    {g.name}
                  </span>
                  <div className="flex-1 h-1.5 bg-[#f3eef8] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#BDA6CE] rounded-full"
                      style={{ width: `${g.pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-[#9c84b0] w-7 text-right flex-shrink-0">
                    {g.pct}%
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Buku terbaru */}
        <div className="bg-white border border-[#BDA6CE]/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-[#5c4270]">Buku terbaru</h2>
            <Link
              to="/buku"
              className="text-[11px] text-[#BDA6CE] hover:text-[#9c7ab8] cursor-pointer transition-colors"
            >
              Lihat semua
            </Link>
          </div>
          <div className="flex flex-col gap-1">
            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <p className="text-[11px] text-red-400 text-center py-2">
                Gagal memuat buku terbaru.
              </p>
            ) : bukuTerbaru.length === 0 ? (
              <p className="text-[11px] text-[#9c84b0] text-center py-2">
                Belum ada buku.
              </p>
            ) : (
              bukuTerbaru.map((b, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[#f7f4fa] transition-colors cursor-pointer"
                >
                  <div className="w-7 h-9 rounded bg-[#BDA6CE] flex items-center justify-center flex-shrink-0">
                    <IconBukuSmall />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#5c4270] truncate">
                      {b.judul}
                    </p>
                    <p className="text-[10px] text-[#9c84b0]">
                      {b.author?.nama || b.author_id}
                    </p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ede3f5] text-[#7c5c9a] flex-shrink-0">
                    {Array.isArray(b.genre) ? b.genre[0] : b.genre}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Beranda;
