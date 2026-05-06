const LandingStats = ({ stats, loading }) => {
  const items = [
    { value: stats?.totalBuku,     label: "Total Buku Tersedia" },
    { value: stats?.totalPenulis,  label: "Penulis Terdaftar"   },
    { value: stats?.totalPengguna, label: "Pengguna Aktif"      },
  ];

  return (
    <section id="statistik" className="px-8 pb-16 max-w-[900px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((s, i) => (
          <div
            key={i}
            className="bg-white border border-[#BDA6CE]/20 rounded-2xl p-6 text-center hover:border-[#BDA6CE]/50 hover:shadow-sm transition-all duration-200 group"
          >
            <div className="w-8 h-0.5 bg-gradient-to-r from-[#BDA6CE] to-[#9c7ab8] rounded-full mx-auto mb-4 group-hover:w-14 transition-all duration-300" />
            <p className="lp-playfair text-[40px] leading-none text-[#5c4270]">
              {loading ? (
                <span className="text-[#BDA6CE] animate-pulse">—</span>
              ) : (
                s.value?.toLocaleString("id-ID") ?? "0"
              )}
            </p>
            <p className="text-[12px] text-[#9c84b0] mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LandingStats;