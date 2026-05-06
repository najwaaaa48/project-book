const VARIANTS = {
  empty: {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="#BDA6CE" strokeWidth={1.5} width={26} height={26}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
    ),
    iconBg: "bg-[#f3eef8]",
    ringColor: "border-[#BDA6CE]/40",
    title: "Belum ada data",
    desc: "Data yang kamu cari belum tersedia. Coba tambahkan data baru.",
    titleColor: "text-[#5c4270]",
  },
  error: {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="#e57373" strokeWidth={1.5} width={26} height={26}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
    iconBg: "bg-red-50",
    ringColor: "border-red-200",
    title: "Gagal memuat data",
    desc: "Terjadi kesalahan saat mengambil data. Periksa koneksi dan coba lagi.",
    titleColor: "text-red-500",
  },
  notFound: {
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="#BDA6CE" strokeWidth={1.5} width={26} height={26}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0015.803 15.803z" />
      </svg>
    ),
    iconBg: "bg-[#f3eef8]",
    ringColor: "border-[#BDA6CE]/40",
    title: "Tidak ditemukan",
    desc: "Hasil pencarian tidak ditemukan. Coba kata kunci lain.",
    titleColor: "text-[#5c4270]",
  },
};

export default function EmptyState({
  variant = "empty",
  title,
  desc,
  actionLabel,
  onAction,
  fullHeight = true,
}) {
  const v = VARIANTS[variant] ?? VARIANTS.empty;

  const resolvedTitle = title ?? v.title;
  const resolvedDesc  = desc  ?? v.desc;

  const defaultActionLabel =
    variant === "error" ? "Coba Lagi" : variant === "empty" ? "+ Tambah Baru" : null;
  const resolvedActionLabel = actionLabel ?? defaultActionLabel;

  return (
    <div
      className={`flex items-center justify-center w-full ${fullHeight ? "min-h-[60vh]" : "py-10"}`}
    >
      <div
        className="flex flex-col items-center gap-4 px-10 py-10 bg-white border border-[#BDA6CE]/20 rounded-2xl text-center max-w-xs"
        style={{ animation: "es-fade-in 0.4s ease both" }}
      >
        {/* Icon */}
        <div
          className="relative w-[72px] h-[72px] flex-shrink-0"
          style={{ animation: "es-float 3s ease-in-out infinite" }}
        >
          {/* Dashed rotating ring */}
          <div
            className={`absolute inset-0 rounded-full border-dashed border ${v.ringColor}`}
            style={{ animation: "es-spin-slow 12s linear infinite" }}
          />
          {/* Icon background */}
          <div className={`absolute inset-[10px] rounded-full ${v.iconBg} flex items-center justify-center`}>
            {v.icon}
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-1.5">
          <p className={`text-[15px] font-medium ${v.titleColor}`} style={{ fontFamily: "Georgia, serif" }}>
            {resolvedTitle}
          </p>
          <p className="text-xs text-[#9c84b0] leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
            {resolvedDesc}
          </p>
        </div>

        {/* Action button */}
        {onAction && resolvedActionLabel && (
          <button
            onClick={onAction}
            className={`mt-1 px-5 py-2 rounded-xl text-xs transition-all duration-200 hover:-translate-y-px cursor-pointer
              ${
                variant === "error"
                  ? "bg-red-50 text-red-400 hover:bg-red-400 hover:text-white"
                  : "bg-[#ede3f5] text-[#7c5c9a] hover:bg-[#BDA6CE] hover:text-white"
              }`}
            style={{ fontFamily: "Georgia, serif", letterSpacing: "0.02em" }}
          >
            {resolvedActionLabel}
          </button>
        )}
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes es-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes es-fade-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes es-spin-slow {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}