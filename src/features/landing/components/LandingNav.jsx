import { Link } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

const LandingNav = () => (
  <nav className="sticky top-0 z-50 bg-[#f7f4fa]/85 backdrop-blur-md border-b border-[#BDA6CE]/20 px-8 h-[60px] flex items-center justify-between">
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg bg-[#BDA6CE] flex items-center justify-center">
        <LayoutDashboard className="w-4 h-4 text-white" />
      </div>
      <span className="lp-playfair text-[16px] text-[#5c4270]">LibraryApp</span>
    </div>

    <div className="hidden sm:flex items-center gap-7">
      <a href="#fitur" className="text-[13px] text-[#9c84b0] hover:text-[#5c4270] transition-colors">
        Fitur
      </a>
      <a href="#tentang" className="text-[13px] text-[#9c84b0] hover:text-[#5c4270] transition-colors">
        Tentang
      </a>
    </div>

    <Link
      to="/auth/login"
      className="px-4 py-2 bg-[#BDA6CE] hover:bg-[#9c7ab8] text-white text-xs font-medium rounded-lg transition-colors"
    >
      Masuk
    </Link>
  </nav>
);

export default LandingNav;