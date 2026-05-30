import AnimateOnScroll from "./AnimateOnScroll";

const solutions = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const n7Banking = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

const socials = ["LinkedIn", "X"];

const offices = [
  {
    city: "London",
    address:
      "Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.",
  },
  {
    city: "Dubai",
    address:
      "Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates",
  },
  {
    city: "London",
    address:
      "Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India",
  },
];

function FooterLink({ label }) {
  return (
    <li>
      <a
        href="#"
        className="flex items-center justify-between group text-white/55 hover:text-white transition-colors py-1"
        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem" }}
      >
        <span>{label}</span>
        <span className="text-white/35 group-hover:text-white transition-colors ml-6">
          →
        </span>
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer
      style={{ fontFamily: "'DM Sans', sans-serif", background: "#04060f" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>

      {/* ── CTA BANNER ── */}
      <AnimateOnScroll direction="up">
        <div
          className="w-full px-10 py-10"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div
            className="max-w-7xl mx-auto flex items-center justify-between gap-10"
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 6,
              padding: "44px 52px",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            {/* Left: heading + desc */}
            <div style={{ flex: "0 0 52%" }}>
              <h2
                className="text-white font-bold leading-tight mb-5"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Take the full advantage of going paper-less now.
              </h2>
              <p
                className="text-white/40 text-sm font-light leading-relaxed max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                CB7 helps your financial institution improve the client
                experience, automate and optimize procedures, simplify banking
                operations
              </p>
            </div>

            {/* Right: buttons */}
            <div className="flex items-center gap-5 flex-shrink-0">
              <button
                className="text-white text-xs font-bold tracking-widest px-10 py-4 hover:bg-white/5 transition-all cursor-pointer"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  letterSpacing: "0.12em",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 6,
                  background: "transparent",
                }}
              >
                CONTACT US
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest px-10 py-4 transition-all cursor-pointer"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  letterSpacing: "0.12em",
                  borderRadius: 6,
                  border: "none",
                }}
              >
                REQUEST DEMO
              </button>
            </div>
          </div>
        </div>

        {/* ── FOOTER BODY ── */}
        <div className="max-w-7xl mx-auto px-10 py-20">
          <div className="flex gap-16 items-start">
            {/* ── LEFT: N7 logo box ── */}
            <div className="flex-shrink-0" style={{ width: 340 }}>
              <div
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderLeft: "2px solid rgba(140, 60, 220, 0.8)",
                  borderRadius: 4,
                  overflow: "hidden",
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.01)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "10rem",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.06em",
                    background:
                      "linear-gradient(135deg, #60b4f8 0%, #2563eb 50%, #1e3fa0 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    userSelect: "none",
                  }}
                >
                  N7
                </span>
              </div>
            </div>

            {/* ── RIGHT: columns ── */}
            <div className="flex-1 flex flex-col gap-14">
              {/* Office addresses */}
              <div className="grid grid-cols-3 gap-10">
                {offices.map((o, i) => (
                  <div key={i}>
                    <p
                      className="text-white font-semibold mb-3"
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: "0.95rem",
                      }}
                    >
                      {o.city}
                    </p>
                    <p
                      className="text-white/40 leading-relaxed"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.82rem",
                        fontWeight: 300,
                      }}
                    >
                      {o.address}
                    </p>
                  </div>
                ))}
              </div>

              {/* Thin divider */}
              <div
                style={{ height: 1, background: "rgba(255,255,255,0.07)" }}
              />

              {/* Nav link columns */}
              <div className="grid grid-cols-3 gap-10">
                {/* Solutions */}
                <div>
                  <p
                    className="text-white font-semibold mb-5"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.95rem",
                    }}
                  >
                    Solutions
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {solutions.map((s) => (
                      <FooterLink key={s} label={s} />
                    ))}
                  </ul>
                </div>

                {/* N7 Banking */}
                <div>
                  <p
                    className="text-white font-semibold mb-5"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.95rem",
                    }}
                  >
                    N7 Banking
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {n7Banking.map((s) => (
                      <FooterLink key={s} label={s} />
                    ))}
                  </ul>
                </div>

                {/* Our Socials */}
                <div>
                  <p
                    className="text-white font-semibold mb-5"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "0.95rem",
                    }}
                  >
                    Our Socials
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {socials.map((s) => (
                      <FooterLink key={s} label={s} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ── COPYRIGHT ── */}
          <div
            className="mt-16 pt-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p
              className="text-white/25 leading-relaxed"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 300,
              }}
            >
              Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
              Commercial Brand] — [Registered under the Companies Act 2006 in
              England and Wales | Number of Incorporation 13100992]
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </footer>
  );
}
