import laptopimg from "../../assets/laptopimg.png";
import AnimateOnScroll from "../layout/AnimateOnScroll";

const leftFeatures = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

const rightFeatures = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

function CheckIcon() {
  return (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #3b82f6, #2563eb)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginTop: 2,
      }}
    >
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path
          d="M2 5.5L4.5 8L9 3"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function CoreBankingFeaturesSection() {
  return (
    <section
      style={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        /* Purple border glow on left and right edges */
        .cbf-section::before,
        .cbf-section::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, transparent 0%, rgba(130, 60, 220, 0.7) 40%, rgba(100, 40, 200, 0.7) 60%, transparent 100%);
          z-index: 3;
        }
        .cbf-section::before { left: 0; }
        .cbf-section::after  { right: 0; }

        .cbf-inner {
          position: relative;
          z-index: 2;
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          align-items: stretch;
          min-height: 520px;
        }

        /* ── LEFT: laptop image area ── */
        .cbf-left {
          flex: 0 0 48%;
          position: relative;
          display: flex;
          align-items: flex-end;
          overflow: visible;
        }

        /* Image sits flush to the left edge, slightly overflowing top */
        .cbf-laptop-img {
          width: 105%;
          max-width: 680px;
          display: block;
          object-fit: cover;
          position: relative;
          z-index: 2;
          margin-left: -2px;
        }

        /* Glow bar below laptop */
        .cbf-glow-bar {
          position: absolute;
          bottom: 48px;
          left: 20px;
          width: 72%;
          height: 10px;
          background: rgba(80, 40, 180, 0.35);
          border-radius: 50%;
          filter: blur(8px);
          z-index: 1;
        }

        /* ── RIGHT: copy ── */
        .cbf-right {
          flex: 1;
          padding: 72px 48px 72px 56px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .cbf-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.5rem, 2.4vw, 2.1rem);
          font-weight: 700;
          color: #fff;
          line-height: 1.25;
          letter-spacing: -0.01em;
          margin: 0 0 28px;
          max-width: 520px;
        }

        .cbf-what {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 20px;
          letter-spacing: 0.01em;
        }

        .cbf-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 32px;
        }

        .cbf-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .cbf-feature-item:last-child {
          border-bottom: none;
        }

        .cbf-feature-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.75);
          font-weight: 400;
          line-height: 1.5;
        }
      `}</style>

      <div className="cbf-section" style={{ position: "relative" }}>
        {/* Purple side borders */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: 2,
            background:
              "linear-gradient(180deg, transparent 0%, rgba(130,60,220,0.7) 40%, rgba(100,40,200,0.7) 60%, transparent 100%)",
            zIndex: 3,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: 2,
            background:
              "linear-gradient(180deg, transparent 0%, rgba(130,60,220,0.7) 40%, rgba(100,40,200,0.7) 60%, transparent 100%)",
            zIndex: 3,
          }}
        />

        <div className="cbf-inner">
          {/* ── LEFT: laptop placeholder ── */}
          <AnimateOnScroll direction="right" delay={0.2}>
            <div className="cbf-left">
              {/* Glow beneath laptop */}
              <div className="cbf-glow-bar" />

              {/*
              Drop your laptop image here:
              <img src="/your-kyc-dashboard.png" alt="KYC Dashboard" className="cbf-laptop-img" />
            */}
              <div
                style={{
                  width: "105%",
                  maxWidth: 680,
                  height: 480,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.12)",
                  fontSize: "0.72rem",
                  fontFamily: "'DM Sans', sans-serif",
                  letterSpacing: "0.08em",
                  border: "1.5px dashed rgba(100,130,200,0.2)",
                  borderRadius: 8,
                  marginLeft: -2,
                }}
              >
                <img
                  src={laptopimg}
                  alt="KYC Dashboard"
                  className="cbf-laptop-img"
                />
              </div>
            </div>
          </AnimateOnScroll>

          {/* ── RIGHT: features ── */}
          <div className="cbf-right">
            <h2 className="cbf-heading">
              Run a more efficient, flexible, and digitally connected
              corebanking system
            </h2>

            <div className="cbf-what">What you will get:</div>

            <div className="cbf-features-grid">
              {/* Left column */}
              <div>
                {leftFeatures.map((f, i) => (
                  <div key={i} className="cbf-feature-item">
                    <CheckIcon />
                    <span className="cbf-feature-text">{f}</span>
                  </div>
                ))}
              </div>
              {/* Right column */}
              <div>
                {rightFeatures.map((f, i) => (
                  <div key={i} className="cbf-feature-item">
                    <CheckIcon />
                    <span className="cbf-feature-text">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
