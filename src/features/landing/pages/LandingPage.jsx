import { useBeranda } from "../../dashboard/hooks/useBeranda";
import LandingNav      from "../components/LandingNav";
import LandingHero     from "../components/LandingHero";
import LandingStats    from "../components/LandingStats";
import LandingFeatures from "../components/LandingFeatures";
import LandingCta      from "../components/LandingCta";
import LandingFooter   from "../components/LandingFooter";

const LandingPage = () => {
  const { stats, bukuTerbaru, loading } = useBeranda();

  return (
    <div className="font-sans bg-[#f7f4fa] text-[#5c4270] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');

        .lp-playfair { font-family: 'Playfair Display', serif; }

        /* Dot grid background */
        .lp-dot-grid {
          background-image: radial-gradient(circle, rgba(189,166,206,0.25) 1px, transparent 1px);
          background-size: 28px 28px;
        }

        /* Entrance animations */
        @keyframes lp-fade-up {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .lp-anim-1 { animation: lp-fade-up 0.5s ease both; }
        .lp-anim-2 { animation: lp-fade-up 0.5s ease 0.10s both; }
        .lp-anim-3 { animation: lp-fade-up 0.5s ease 0.20s both; }
        .lp-anim-4 { animation: lp-fade-up 0.5s ease 0.30s both; }
        .lp-anim-5 { animation: lp-fade-up 0.5s ease 0.42s both; }

        /* Floating orbs */
        @keyframes lp-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-14px); }
        }
        @keyframes lp-float-slow {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        .lp-orb-float      { animation: lp-float      6s ease-in-out infinite; }
        .lp-orb-float-slow { animation: lp-float-slow 9s ease-in-out infinite; }

        /* Book row hover */
        .lp-book-row {
          transition: background 0.2s, transform 0.2s;
        }
        .lp-book-row:hover {
          background: #ede3f5;
          transform: translateX(2px);
        }

        /* Title shimmer */
        @keyframes lp-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .lp-shimmer {
          background: linear-gradient(90deg, #9c7ab8 30%, #d4b8e8 50%, #9c7ab8 70%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: lp-shimmer 3s linear infinite;
        }

        /* CTA decorative spinning rings */
        @keyframes lp-ring-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes lp-ring-spin-rev {
          to { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        .lp-ring-spin     { animation: lp-ring-spin     18s linear infinite; }
        .lp-ring-spin-rev { animation: lp-ring-spin-rev 24s linear infinite; }
      `}</style>

      <LandingNav />
      <LandingHero     bukuTerbaru={bukuTerbaru} loading={loading} />
      <LandingStats    stats={stats}             loading={loading} />
      <LandingFeatures />
      <LandingCta />
      <LandingFooter />
    </div>
  );
};

export default LandingPage;