import React from "react";
import ee861a9d0572ca7a13a963b266418b7612336b7f from "../../assets/ee861a9d0572ca7a13a963b266418b7612336b7f.jpg";
import AnimateOnScroll from "../layout/AnimateOnScroll";

export default function Hero() {
  const logos = [
    "SHELLS",
    "SmartFinder",
    "Zoomerr",
    "ArtVenue",
    "kontrastr",
    "WAVESMARATHON",
  ];

  return (
    <section className="relative pt-44 pb-20 overflow-hidden max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
      {/* 📐 THE PRIMARY 50/50 FLEX-GRID SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
        {/* ⬅️ LEFT CONTENT COLUMN */}
        <div className="w-full lg:col-span-7 space-y-8 text-left z-10">
          <AnimateOnScroll direction="up">
            <h1 className="text-3xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-white leading-[1.08] max-w-2xl">
              The new foundation <br />
              of modern banking
            </h1>
          </AnimateOnScroll>

          <p className="text-gray-400 text-sm md:text-[15px] max-w-md leading-relaxed font-light">
            We drive innovation and growth, provide seamless customer experience
            and operational excellence
          </p>

          {/* Action Row - Precise Rounded Box Outlines */}
          <AnimateOnScroll direction="up" delay={0.15}>
              <div className="flex flex-col sm:flex-row items-start gap-4 pt-2">
              <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 text-white px-9 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase hover:opacity-95 transition-opacity shadow-lg shadow-blue-600/10 text-center">
                  Request Demo
              </button>
                <button className="w-full sm:w-auto border border-gray-800 bg-transparent hover:border-gray-600 text-white px-9 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors text-center">
                Contact Us
              </button>
            </div>
          </AnimateOnScroll>
        </div>

        {/* ➡️ RIGHT MOCKUP CANVAS LAYER */}
        <div className="w-full lg:col-span-5 flex justify-center items-center relative mt-16 lg:mt-0 z-10 select-none">
          {/* Radial Canvas Ambient Background Glow */}
          <div className="absolute w-[350px] h-[350px] bg-blue-500/20 rounded-full blur-[35px] pointer-events-none z-0" />

          {/* Core Graphic Placement Anchor */}
          <div className="relative w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            {/* Main Central Female Laptop Graphic Card */}
            <div className="w-[82%] h-[90%] overflow-hidden rounded-[32px] border border-slate-800/80 shadow-2xl relative bg-slate-900">
              <img
                src={ee861a9d0572ca7a13a963b266418b7612336b7f}
                alt="Fintech user interface experience"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 📋 FLOATING ELEMENT LEFT: Recent Activity Glassmorphic Card */}
            <div className="absolute -bottom-6 -left-10 w-[68%] bg-white/[0.70] backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-20">
              <div className="space-y-3 text-left">
                <span className="text-[9px] uppercase font-bold tracking-widest text-gray-400 block">
                  Recent activity
                </span>
                <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400">
                  <span className="bg-white/10 px-2 py-0.5 rounded-full text-white">
                    This Day
                  </span>
                  <span className="bg-blue-600 px-2 py-0.5 rounded-full text-white">
                    This Week
                  </span>
                  <span className="px-1">This Month</span>
                  <span className="px-1">6 Month</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold">
                      ↗
                    </div>
                    <div>
                      <p className="text-[11px] text-white font-medium leading-none">
                        To Jin · Work
                      </p>
                      <p className="text-[8px] text-gray-500 mt-1">
                        12 Jun 2022
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-white">-$89</span>
                </div>
              </div>
            </div>

            {/* 💳 FLOATING ELEMENT RIGHT: Balance Account Display Card */}
            <div className="absolute top-10 -right-30 w-[55%] bg-white text-slate-900 rounded-2xl p-4 shadow-2xl border border-slate-200 z-20">
              <div className="text-left space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-300 overflow-hidden">
                    <img
                      src="/assets/avatar.png"
                      alt="Toni Kross"
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold leading-none text-slate-800">
                      Toni Kross
                    </p>
                    <p className="text-[8px] text-slate-400 mt-0.5">
                      Good Morning
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">
                    Total balance
                  </p>
                  <p className="text-[17px] font-bold text-slate-900 tracking-tight mt-0.5">
                    $42,295.00 USD
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-1 pt-2 border-t border-slate-100 text-center text-[8px] font-bold text-slate-500">
                  <div className="cursor-pointer hover:text-blue-600 transition-colors">
                    Fund Transfer
                  </div>
                  <div className="cursor-pointer hover:text-blue-600 transition-colors">
                    Add Money
                  </div>
                  <div className="cursor-pointer hover:text-blue-600 transition-colors">
                    More
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🤝 TRUSTED BY COMPANY BRAND STRIP */}
      <div className="mt-32 pt-8 border-t border-slate-900/60 text-left space-y-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
          Trusted By:
        </p>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-6 opacity-40 grayscale select-none">
          {logos.map((logo, index) => (
            <span
              key={index}
              className="text-xs font-bold tracking-widest text-white font-mono uppercase"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
