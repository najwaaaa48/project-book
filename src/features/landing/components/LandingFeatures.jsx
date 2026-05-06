import { featuresData } from "../data/featuresData";

const LandingFeatures = () => (
  <section id="fitur" className="px-8 py-16 bg-white border-y border-[#BDA6CE]/15">
    <p className="text-center text-[10px] tracking-[0.15em] uppercase text-[#BDA6CE] mb-3">
      Fitur Unggulan
    </p>
    <h2 className="lp-playfair text-[clamp(24px,4vw,36px)] text-center text-[#5c4270] mb-12">
      Semua yang kamu butuhkan
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[900px] mx-auto">
      {featuresData.map((f, i) => (
        <div
          key={i}
          className="group p-6 border border-[#BDA6CE]/20 rounded-2xl hover:border-[#BDA6CE] hover:-translate-y-1 hover:shadow-md hover:shadow-[#BDA6CE]/10 transition-all duration-300 cursor-default"
        >
          <div className="w-10 h-10 rounded-[10px] bg-[#f3eef8] group-hover:bg-[#ede3f5] flex items-center justify-center mb-4 transition-colors duration-200">
            {f.icon}
          </div>

          <div className="w-6 h-0.5 bg-[#BDA6CE]/40 group-hover:bg-[#9c7ab8] group-hover:w-10 rounded-full mb-3 transition-all duration-300" />

          <p className="text-[14px] font-medium text-[#5c4270] mb-2">{f.title}</p>
          <p className="text-[12px] text-[#9c84b0] leading-[1.7] font-light">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default LandingFeatures;