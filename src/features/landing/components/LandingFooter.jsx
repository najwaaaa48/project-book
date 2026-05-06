const links = ["Tentang", "Kebijakan", "Kontak"];

const LandingFooter = () => (
  <footer id="tentang" className="px-8 py-5 border-t border-[#BDA6CE]/20 flex items-center justify-between flex-wrap gap-3">
    <span className="text-[11px] text-[#9c84b0]">
      © 2026 LibraryApp. Hak cipta dilindungi.
    </span>
    <div className="flex gap-5">
      {links.map((l) => (
        <a
          key={l}
          href="#"
          className="text-[11px] text-[#9c84b0] hover:text-[#5c4270] transition-colors"
        >
          {l}
        </a>
      ))}
    </div>
  </footer>
);

export default LandingFooter;