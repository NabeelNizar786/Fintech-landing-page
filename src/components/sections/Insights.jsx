export default function InsightsSection() {
  const cards = [
    {
      large: true,
    },
    {},
    {},
  ];

  return (
    <section
      className="bg-[#02131d] py-24 px-6 relative overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');`}</style>

      {/* BACKGROUND GLOW */}
      <div className="absolute left-[-200px] top-40 w-[700px] h-[700px] bg-blue-900/20 blur-[180px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-20">
          {/* LEFT SIDE */}
          <div className="pt-8">
            <h2
              className="text-white text-[64px] leading-[74px] font-light max-w-xl tracking-[-2px]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Get yourself up-to-speed on all the things happening in fintech
            </h2>

            <button
              className="mt-16 border border-gray-400 text-white px-14 py-5 rounded-2xl tracking-[3px] text-sm hover:bg-white hover:text-black transition-all duration-300"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              INSIGHTS
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div>
            {/* TOP LARGE CARD */}
            <div className="bg-[#041a24] rounded-[28px] p-6 flex flex-col lg:flex-row gap-8 min-h-[320px]">
              {/* IMAGE AREA */}
              <div className="bg-[#0b1d59] rounded-[18px] w-full lg:w-[320px] h-[250px] flex items-center justify-center shrink-0">
                {/* Pattern */}
                <div className="grid grid-cols-2 gap-8">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="w-20 h-20 relative">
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
              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <p
                    className="text-[#2b8fdc] text-xs tracking-[3px] uppercase"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Getting Started
                  </p>

                  <h3
                    className="text-white text-[52px] leading-[58px] font-light mt-5 max-w-xl tracking-[-1px]"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    How to transition from a traditional to a digital bank
                  </h3>

                  <div
                    className="flex items-center gap-5 mt-6 text-[#6d8b99] text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <span>David Grohl</span>
                    <span>17/08/24</span>
                  </div>
                </div>

                <button
                  className="mt-10 border border-[#5f707b] text-[#95a6b1] py-4 rounded-xl tracking-[2px] text-sm hover:bg-white hover:text-black transition"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  READ MORE
                </button>
              </div>
            </div>

            {/* BOTTOM CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="bg-[#041a24] rounded-[28px] p-7 min-h-[420px] flex flex-col justify-between"
                >
                  <div>
                    <p
                      className="text-[#2b8fdc] text-xs tracking-[3px] uppercase"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Getting Started
                    </p>

                    <h3
                      className="text-white text-[42px] leading-[50px] font-light mt-5 tracking-[-1px]"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      How to transition from a traditional to a digital bank
                    </h3>

                    <div
                      className="flex items-center gap-5 mt-6 text-[#6d8b99] text-sm"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      <span>David Grohl</span>
                      <span>17/08/24</span>
                    </div>
                  </div>

                  <button
                    className="mt-10 border border-[#5f707b] text-[#95a6b1] py-4 rounded-xl tracking-[2px] text-sm hover:bg-white hover:text-black transition"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    READ MORE
                  </button>
                </div>
              ))}
            </div>

            {/* BOTTOM LINK */}
            <div className="flex justify-end mt-8">
              <button
                className="text-[#49a7ff] text-sm tracking-[3px] uppercase border-b border-[#49a7ff] pb-1 hover:opacity-80 transition"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Read all insights →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
