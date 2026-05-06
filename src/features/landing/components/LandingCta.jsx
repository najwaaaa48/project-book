import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const LandingCta = () => (
  <section className="relative px-8 py-24 flex flex-col items-center gap-5 text-center overflow-hidden">
    <div className="absolute w-[350px] h-[350px] rounded-full bg-[#c5a8d8]/30 blur-[70px] -top-24 -left-14 pointer-events-none lp-orb-float-slow" />
    <div className="absolute w-[250px] h-[250px] rounded-full bg-[#d4b8e8]/30 blur-[70px] -bottom-12 -right-10 pointer-events-none lp-orb-float" />

    <div className="absolute w-[500px] h-[500px] rounded-full border border-[#BDA6CE]/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none lp-ring-spin" />
    <div className="absolute w-[380px] h-[380px] rounded-full border border-dashed border-[#BDA6CE]/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none lp-ring-spin-rev" />

    <p className="relative z-10 text-[10px] tracking-[0.15em] uppercase text-[#BDA6CE]">
      Mulai Sekarang
    </p>
    <h2 className="relative z-10 lp-playfair text-[clamp(26px,4vw,40px)] text-[#5c4270] max-w-lg">
      Siap mengelola perpustakaan dengan lebih efisien?
    </h2>
    <p className="relative z-10 text-[14px] text-[#9c84b0] max-w-[400px] leading-[1.7] font-light">
      Masuk ke dashboard dan mulai kelola koleksi buku, penulis, serta pengguna dalam satu platform.
    </p>
    <Link
      to="/auth/login"
      className="group relative z-10 flex items-center gap-2 px-8 py-3.5 bg-[#5c4270] hover:bg-[#9c7ab8] text-white text-[13px] font-medium rounded-[10px] transition-all duration-300 hover:-translate-y-px shadow-md hover:shadow-[#BDA6CE]/40 hover:shadow-lg mt-2"
    >
      Masuk ke Dashboard
      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  </section>
);

export default LandingCta;