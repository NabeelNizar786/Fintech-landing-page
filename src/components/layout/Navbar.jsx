import React from "react";

export default function Navbar() {
  return (
    <div className="w-full px-6 md:px-16 lg:px-24 pt-6 absolute top-0 left-0 z-50">
      <nav className="max-w-7xl mx-auto bg-[#1e222b]/90 border border-slate-800/80 rounded-2xl px-8 py-4 flex items-center justify-between shadow-2xl backdrop-blur-md">
        {/* 🏷️ BRAND LOGO MARK */}
        <div className="text-2xl font-bold tracking-tight text-white select-none">
          N7
        </div>

        {/* 🗺️ NAVIGATION ANCHORS MIDDLE */}
        <div className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-[0.08em] text-gray-300 uppercase">
          <a
            href="#"
            className="hover:text-white transition-colors flex items-center gap-1.5 group"
          >
            Solutions
            <svg
              className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-y-0.5 duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </a>

          <a
            href="#"
            className="hover:text-white transition-colors flex items-center gap-1.5 group"
          >
            Resources
            <svg
              className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors transform group-hover:translate-y-0.5 duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </a>

          <a
            href="#"
            className="hover:text-white transition-colors tracking-[0.08em]"
          >
            About Us
          </a>
        </div>

        {/* 🎯 ACTION BUTTON TRIGGER */}
        <div>
          <button className="border border-gray-600/80 hover:border-white rounded-xl px-6 py-2.5 text-[11px] font-bold tracking-[0.08em] uppercase text-white hover:bg-white hover:text-black transition-all duration-300 shadow-sm">
            Request Demo
          </button>
        </div>
      </nav>
    </div>
  );
}
