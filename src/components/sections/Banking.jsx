import cf6d5ba6cd6512a5bf998febcf101b68f11336d4 from "../../assets/cf6d5ba6cd6512a5bf998febcf101b68f11336d4.png";
import AnimateOnScroll from "../layout/AnimateOnScroll";

export default function CloudBankingSection() {
  return (
    <section
      style={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
        padding: "80px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        /* Big watermark N7 */
        .cb-watermark {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Syne', sans-serif;
          font-size: clamp(220px, 28vw, 340px);
          font-weight: 800;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.04);
          letter-spacing: -0.05em;
          pointer-events: none;
          user-select: none;
          white-space: nowrap;
          line-height: 1;
        }

        /* Left section border lines (the rectangular outline glimpsed in screenshot) */
        .cb-rect-outline {
          position: absolute;
          top: 50%;
          left: 38%;
          transform: translate(-50%, -50%);
          width: 320px;
          height: 220px;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 2px;
          pointer-events: none;
        }

        .cb-inner {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          align-items: center;
          gap: 60px;
          min-height: 480px;
        }

        /* ── LEFT copy ── */
        .cb-left {
          flex: 0 0 38%;
        }
        .cb-heading {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 700;
          color: #fff;
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 20px;
        }
        .cb-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.45);
          font-weight: 300;
          line-height: 1.65;
          margin-bottom: 36px;
          max-width: 320px;
        }
        .cb-btn-primary {
          display: inline-block;
          background: linear-gradient(135deg, #3a7bd5 0%, #2563eb 100%);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.13em;
          padding: 15px 36px;
          border-radius: 7px;
          border: none;
          cursor: pointer;
          margin-bottom: 22px;
          display: block;
          width: fit-content;
          transition: opacity 0.2s, transform 0.15s;
        }
        .cb-btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

        .cb-learn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #3b82f6;
          border-bottom: 1px solid #3b82f6;
          padding-bottom: 1px;
          cursor: pointer;
          transition: color 0.2s;
        }
        .cb-learn:hover { color: #60a5fa; border-color: #60a5fa; }

        /* ── RIGHT dashboard mockup ── */
        .cb-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
          align-items: flex-start;
          position: relative;
        }

        .laptop-wrap {
          position: relative;
          width: 100%;
          max-width: 640px;
        }


      `}</style>

      {/* Watermark */}
      <div className="cb-watermark">N7</div>

      {/* Decorative outline */}
      <div className="cb-rect-outline" />

      <div className="cb-inner">
        {/* ── LEFT ── */}
        <AnimateOnScroll direction="right" delay={0.2}>
          <div className="cb-left">
            <h2 className="cb-heading">A complete cloud-based core banking.</h2>
            <p className="cb-sub">
              Faster time to market with our cloud-based core banking services
            </p>
            <button className="cb-btn-primary">REQUEST DEMO</button>
            <span className="cb-learn">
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

        {/* ── RIGHT: Image placeholder — drop your laptop screenshot here ── */}
        <AnimateOnScroll direction="left" delay={0.2}>
          <div className="cb-right">
            <div
              style={{
                width: "100%",
                maxWidth: 640,
                height: 420,
                borderRadius: 14,
                border: "1.5px dashed rgba(100,130,200,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255,255,255,0.15)",
                fontSize: "0.75rem",
                fontFamily: "'DM Sans', sans-serif",
                letterSpacing: "0.08em",
              }}
            >
              {/* Replace this div with:  */}
              <img
                src={cf6d5ba6cd6512a5bf998febcf101b68f11336d4}
                alt="AML Dashboard"
                style={{ width: "100%", borderRadius: 14 }}
              />
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
