import React from "react";

const Background = () => {
  return (
    <div className="hidden md:flex flex-col justify-between h-full bg-gradient-to-br from-[#6C5FAF] via-[#9B8EC7] to-[#BDA6CE] p-10 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-white/10" />
      <div className="absolute top-1/2 -right-20 w-48 h-48 rounded-full bg-white/5" />

      {/* Logo area */}
      <div className="relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-white font-semibold text-lg">BookShelf</span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 space-y-4">
        <div className="w-12 h-1 bg-white/60 rounded-full" />
        <h1 className="text-white font-bold text-3xl leading-tight">
          Selamat Datang<br />Kembali
        </h1>
        <p className="text-white/80 text-sm leading-relaxed max-w-xs">
          Masuk untuk melanjutkan pengelolaan koleksi buku Anda. Kelola, lacak, dan nikmati bacaan favoritmu.
        </p>
      </div>

      {/* Bottom quote */}
      <div className="relative z-10 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
        <p className="text-white/90 text-sm italic leading-relaxed">
          "Membaca adalah petualangan tanpa batas."
        </p>
        <p className="text-white/60 text-xs mt-2">— Koleksi Buku Anda</p>
      </div>
    </div>
  );
};

export default Background;