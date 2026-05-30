import { useState } from "react";

const slides = [
  {
    tag: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    company: "Zoomerr",
  },
  {
    tag: "GETTING STARTED",
    title: "How we modernized core banking for a fintech startup",
    company: "SmartFinder",
  },
  {
    tag: "GETTING STARTED",
    title: "Digital transformation for a leading financial institution",
    company: "ArtVenue",
  },
  {
    tag: "GETTING STARTED",
    title: "Building seamless customer experience from the ground up",
    company: "kontrastr",
  },
];

// The 2x2 X-logo pattern (curved X shapes in blue)
function LogoPattern() {
  return (
    <div
      className="w-full h-full grid grid-cols-2 grid-rows-2 gap-6 p-10"
      style={{ background: "#0d1b3e" }}
    >
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center justify-center">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            className="w-full h-full max-w-[90px] max-h-[90px]"
          >
            {/* Top-left arc */}
            <path
              d="M40 40 C30 30 10 30 10 15 C10 8 15 4 22 4 C32 4 38 14 40 20"
              fill="#6ab4f0"
            />
            {/* Top-right arc */}
            <path
              d="M40 40 C50 30 70 30 70 15 C70 8 65 4 58 4 C48 4 42 14 40 20"
              fill="#6ab4f0"
            />
            {/* Bottom-left arc */}
            <path
              d="M40 40 C30 50 10 50 10 65 C10 72 15 76 22 76 C32 76 38 66 40 60"
              fill="#6ab4f0"
            />
            {/* Bottom-right arc */}
            <path
              d="M40 40 C50 50 70 50 70 65 C70 72 65 76 58 76 C48 76 42 66 40 60"
              fill="#6ab4f0"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

// Peek card shown on sides (faded, partial)
function PeekCard({ side }) {
  return (
    <div
      className="absolute top-0 bottom-0 flex items-center"
      style={{
        [side]: 0,
        width: 200,
        zIndex: 1,
        opacity: 0.25,
        pointerEvents: "none",
      }}
    >
      <div
        className="w-full rounded-2xl overflow-hidden"
        style={{
          height: 380,
          background: "#0d1b3e",
          border: "1px solid rgba(255,255,255,0.08)",
          clipPath:
            side === "left"
              ? "inset(0 0 0 60px round 16px)"
              : "inset(0 60px 0 0 round 16px)",
        }}
      >
        <LogoPattern />
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + slides.length) % slides.length);
  const next = () => setActive((a) => (a + 1) % slides.length);

  const slide = slides[active];

  return (
    <section
      className="w-full py-20 overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>

      {/* ── TITLE ── */}
      <h2
        className="text-center text-white font-bold mb-16"
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
          letterSpacing: "-0.02em",
        }}
      >
        Our Case Studies
      </h2>

      {/* ── CAROUSEL AREA ── */}
      <div
        className="relative flex items-center justify-center"
        style={{ minHeight: 420 }}
      >
        {/* Peek left */}
        <PeekCard side="left" />

        {/* Peek right */}
        <PeekCard side="right" />

        {/* Active card */}
        <div
          className="relative z-10 flex rounded-2xl overflow-hidden"
          style={{
            width: "min(900px, 85vw)",
            minHeight: 380,
            background: "#080f1f",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 60px rgba(0,0,0,0.5)",
          }}
        >
          {/* Left: image panel */}
          <div style={{ flex: "0 0 46%", background: "#0d1b3e" }}>
            <LogoPattern />
          </div>

          {/* Right: content */}
          <div
            className="flex flex-col justify-between"
            style={{ flex: 1, padding: "44px 48px" }}
          >
            <div>
              {/* Tag */}
              <p
                className="text-blue-400 font-semibold mb-5"
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {slide.tag}
              </p>

              {/* Heading */}
              <h3
                className="text-white font-semibold leading-tight mb-8"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                  lineHeight: 1.2,
                }}
              >
                {slide.title}
              </h3>

              {/* Company badge */}
              <div className="flex items-center gap-3">
                {/* Icon circle */}
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 32,
                    height: 32,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke="#6ab4f0"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M10 6v4l3 2"
                      stroke="#6ab4f0"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span
                  className="text-white/70 font-medium"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.95rem",
                  }}
                >
                  {slide.company}
                </span>
              </div>
            </div>

            {/* READ MORE button */}
            <button
              className="w-full text-white/70 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                padding: "16px 0",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 8,
                background: "transparent",
                marginTop: 40,
              }}
            >
              READ MORE
            </button>
          </div>
        </div>
      </div>

      {/* ── NAVIGATION ROW ── */}
      <div className="relative flex items-center justify-center gap-6 mt-12 px-10">
        {/* Prev button */}
        <button
          onClick={prev}
          className="flex items-center justify-center rounded-full transition-all hover:bg-white/10 cursor-pointer"
          style={{
            width: 48,
            height: 48,
            border: "1.5px solid rgba(255,255,255,0.25)",
            background: "transparent",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M11 14L6 9L11 4"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all cursor-pointer"
              style={{
                height: 8,
                width: i === active ? 28 : 8,
                borderRadius: 99,
                background:
                  i === active
                    ? "rgba(107,180,240,0.9)"
                    : "rgba(255,255,255,0.25)",
                border: "none",
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={next}
          className="flex items-center justify-center rounded-full transition-all hover:bg-white/10 cursor-pointer"
          style={{
            width: 48,
            height: 48,
            border: "1.5px solid rgba(255,255,255,0.25)",
            background: "transparent",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M7 4L12 9L7 14"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* VIEW ALL link — absolute right */}
        <a
          href="#"
          className="absolute right-10 text-blue-400 hover:text-blue-300 transition-colors"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            borderBottom: "1px solid rgba(96,165,250,0.7)",
            paddingBottom: 2,
          }}
        >
          VIEW ALL →
        </a>
      </div>
    </section>
  );
}
