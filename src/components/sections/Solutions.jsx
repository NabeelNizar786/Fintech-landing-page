import AnimateOnScroll from "../layout/AnimateOnScroll";

const solutions = [
  {
    id: 1,
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.4"
      >
        <path
          d="M19 4 C10 4 4 10 4 19 C4 28 10 34 19 34 C28 34 34 28 34 19"
          strokeLinecap="round"
        />
        <path d="M19 4 C22 10 22 28 19 34" strokeLinecap="round" />
        <path d="M4 19 C10 16 28 16 34 19" strokeLinecap="round" />
        <path d="M26 4 C30 8 34 13 34 19" strokeLinecap="round" />
        <path d="M26 4 C22 8 20 13 19 19" strokeLinecap="round" />
      </svg>
    ),
    title: "Core Banking CB7",
    badge: null,
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
  },
  {
    id: 2,
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.4"
      >
        <path d="M10 10 L28 28 M28 10 L10 28" strokeLinecap="round" />
        <path d="M19 4 L34 19 L19 34 L4 19 Z" />
      </svg>
    ),
    title: "Digital Banking N7",
    badge: null,
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
  },
  {
    id: 3,
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.4"
      >
        <circle cx="19" cy="19" r="14" />
        <path d="M7 12 Q19 19 31 12" strokeLinecap="round" />
        <path d="M7 26 Q19 19 31 26" strokeLinecap="round" />
        <path d="M12 7 Q19 19 12 31" strokeLinecap="round" />
        <path d="M26 7 Q19 19 26 31" strokeLinecap="round" />
      </svg>
    ),
    title: "Open Banking",
    badge: null,
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
  },
  {
    id: 4,
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.4"
      >
        <path
          d="M19 4 L26 12 L34 10 L32 18 L38 24 L30 25 L27 33 L19 29 L11 33 L8 25 L0 24 L6 18 L4 10 L12 12 Z"
          transform="translate(0,0) scale(0.85) translate(2,2)"
        />
        <circle cx="19" cy="19" r="5" />
      </svg>
    ),
    title: "Loan Origination System",
    badge: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
  },
  {
    id: 5,
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.4"
      >
        <rect x="6" y="6" width="11" height="11" rx="2" />
        <rect x="21" y="6" width="11" height="11" rx="2" />
        <rect x="6" y="21" width="11" height="11" rx="2" />
        <path d="M21 26.5 L32 26.5 M26.5 21 L26.5 32" strokeLinecap="round" />
      </svg>
    ),
    title: "Loan Management System",
    badge: "NBFC",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
    highlighted: true,
  },
];

export default function SolutionsSection() {
  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "90px 40px 100px",
        fontFamily: "'Syne', 'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .solutions-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0;
        }

        /* Left column: heading + CTA */
        .solutions-left {
          grid-column: 1 / 2;
          grid-row: 1 / 3;
          padding-right: 48px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding-top: 8px;
        }

        /* Right 2 columns for cards */
        .solutions-cards {
          grid-column: 2 / 4;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
        }

        .sol-card {
          padding: 36px 32px 32px;
          border-top: 1px solid rgba(255,255,255,0.08);
          position: relative;
          transition: background 0.25s;
        }
        .sol-card:hover {
          background: rgba(255,255,255,0.02);
        }
        .sol-card.highlighted {
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 4px;
        }

        .sol-badge {
          position: absolute;
          top: 36px;
          right: 32px;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.4);
          font-family: 'DM Sans', sans-serif;
        }

        .sol-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.15rem;
          font-weight: 600;
          color: #fff;
          margin: 16px 0 14px;
          line-height: 1.3;
        }

        .sol-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.45);
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 20px;
        }

        .learn-more {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #3b82f6;
          text-decoration: none;
          border-bottom: 1px solid #3b82f6;
          padding-bottom: 1px;
          cursor: pointer;
          transition: color 0.2s;
        }
        .learn-more:hover { color: #60a5fa; border-color: #60a5fa; }

        .btn-request {
          display: inline-block;
          border: 1.5px solid rgba(255,255,255,0.3);
          color: #fff;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          padding: 14px 28px;
          border-radius: 6px;
          background: transparent;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, background 0.2s;
          margin-top: 36px;
          width: fit-content;
        }
        .btn-request:hover {
          border-color: rgba(255,255,255,0.6);
          background: rgba(255,255,255,0.04);
        }

        /* bottom row: lone card centered under col 2 */
        .sol-bottom-row {
          grid-column: 2 / 4;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
      `}</style>

      <div className="solutions-grid">
        {/* ── Left: Heading + CTA ── */}
        <div className="solutions-left">
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            All of our solutions are tailor-made to your needs
          </h2>
          <button className="btn-request">REQUEST DEMO</button>
        </div>

        {/* ── Right: 2-col card grid ── */}
        <div className="solutions-cards">
          {solutions.slice(0, 4).map((sol, i) => (
            <AnimateOnScroll key={sol.id} direction="up" delay={i * 0.1}>
              <div
                key={sol.id}
                className={`sol-card${sol.highlighted ? " highlighted" : ""}`}
              >
                {sol.badge && <span className="sol-badge">{sol.badge}</span>}
                {sol.icon}
                <div className="sol-title">{sol.title}</div>
                <div className="sol-desc">{sol.description}</div>
                <span className="learn-more">
                  LEARN MORE
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path
                      d="M2.5 10.5L10.5 2.5M10.5 2.5H4.5M10.5 2.5V8.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* ── Bottom: 5th card under col 2 only ── */}
        <div className="sol-bottom-row">
          <div /> {/* empty left half */}
          <div className={`sol-card highlighted`} style={{ gridColumn: 2 }}>
            {solutions[4].badge && (
              <span className="sol-badge">{solutions[4].badge}</span>
            )}
            {solutions[4].icon}
            <div className="sol-title">{solutions[4].title}</div>
            <div className="sol-desc">{solutions[4].description}</div>
            <span className="learn-more">
              LEARN MORE
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path
                  d="M2.5 10.5L10.5 2.5M10.5 2.5H4.5M10.5 2.5V8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
