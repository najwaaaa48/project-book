export default function LoadingSpinner({ text = "Memuat", fullHeight = true }) {
  return (
    <div
      className={`flex items-center justify-center w-full ${fullHeight ? "min-h-[60vh]" : "py-16"}`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-16 h-16">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: "3px solid transparent",
              borderTopColor: "#9c7ab8",
              borderRightColor: "#BDA6CE",
              animation: "spin-outer 1s cubic-bezier(0.4,0,0.2,1) infinite",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              inset: "10px",
              border: "2px solid transparent",
              borderBottomColor: "#c5a8d8",
              borderLeftColor: "#dcc8ea",
              animation: "spin-inner 0.8s cubic-bezier(0.4,0,0.2,1) infinite",
            }}
          />
          {/* Center dot */}
          <div
            className="absolute rounded-full bg-[#ede3f5]"
            style={{
              inset: "22px",
              animation: "pulse-dot 1.6s ease-in-out infinite",
            }}
          />
        </div>

        <p
          className="text-[#9c84b0] tracking-wider"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "13px",
            animation: "fade-text 1.6s ease-in-out infinite",
          }}
        >
          {text}
          <span className="inline-flex gap-1 ml-1">
            {[0, 0.2, 0.4].map((delay, i) => (
              <span
                key={i}
                className="inline-block w-1 h-1 rounded-full bg-[#BDA6CE]"
                style={{
                  animation: `dot-bounce 1.2s ease-in-out infinite ${delay}s`,
                }}
              />
            ))}
          </span>
        </p>
      </div>

      <style>{`
        @keyframes spin-outer {
          to { transform: rotate(360deg); }
        }
        @keyframes spin-inner {
          to { transform: rotate(-360deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }
        @keyframes fade-text {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}