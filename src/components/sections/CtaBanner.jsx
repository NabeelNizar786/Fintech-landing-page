import AnimateOnScroll from "../layout/AnimateOnScroll";

export default function CTABannerSection() {
  return (
    <section className="w-full px-10 py-12 font-sans">
      <AnimateOnScroll direction="scale" delay={0.1}>
        <div className="relative max-w-6xl mx-auto border border-white/15 rounded-md overflow-hidden min-h-[300px] flex items-center bg-[#05091e]/60">
          {/* CB watermark left */}
          <div
            className="absolute -left-6 top-1/2 -translate-y-1/2 text-[220px] font-extrabold text-transparent select-none pointer-events-none leading-none tracking-tighter"
            style={{
              WebkitTextStroke: "1px rgba(50,100,200,0.18)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            CB
          </div>

          {/* 7 watermark right */}
          <div
            className="absolute -right-4 top-1/2 -translate-y-1/2 text-[220px] font-extrabold text-transparent select-none pointer-events-none leading-none tracking-tighter"
            style={{
              WebkitTextStroke: "1px rgba(50,100,200,0.18)",
              fontFamily: "'Syne', sans-serif",
            }}
          >
            7
          </div>

          {/* Dashed vertical divider */}
          <div
            className="absolute top-0 bottom-0 left-[58%] z-10"
            style={{ borderLeft: "1.5px dashed rgba(60,120,220,0.4)" }}
          >
            {/* Sparkle at midpoint */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6"
            >
              <path
                d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5Z"
                stroke="rgba(100,160,255,0.7)"
                strokeWidth="1"
                fill="rgba(60,120,220,0.15)"
              />
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-20 flex items-center w-full px-14 py-14 gap-10">
            {/* Left: text */}
            <div className="flex-[0_0_55%]">
              <h2
                className="text-white font-bold leading-tight tracking-tight mb-5"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                }}
              >
                Take the full advantage of going paper-less now.
              </h2>
              <p
                className="text-white/45 text-sm font-light leading-relaxed max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                CB7 helps your financial institution improve the client
                experience, automate and optimize procedures, simplify banking
                operations
              </p>
            </div>

            {/* Right: buttons */}
            <div className="flex-1 flex items-center justify-center gap-5">
              <button
                className="border border-white/35 text-white text-xs font-bold tracking-widest px-9 py-4 rounded-md bg-transparent hover:border-white/65 hover:bg-white/5 transition-all whitespace-nowrap cursor-pointer"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                CONTACT US
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest px-9 py-4 rounded-md border-none hover:-translate-y-px transition-all whitespace-nowrap cursor-pointer"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
