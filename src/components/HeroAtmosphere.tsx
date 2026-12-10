"use client";

import React from "react";

const STARS = [
  { x: 6, y: 12, s: 1.5, o: 0.7 },
  { x: 14, y: 22, s: 1, o: 0.45 },
  { x: 21, y: 9, s: 1.5, o: 0.6 },
  { x: 29, y: 18, s: 1, o: 0.5 },
  { x: 35, y: 7, s: 2, o: 0.75 },
  { x: 42, y: 15, s: 1, o: 0.4 },
  { x: 48, y: 26, s: 1.2, o: 0.5 },
  { x: 56, y: 11, s: 1.5, o: 0.65 },
  { x: 63, y: 20, s: 1, o: 0.45 },
  { x: 71, y: 8, s: 1.8, o: 0.7 },
  { x: 78, y: 16, s: 1, o: 0.5 },
  { x: 86, y: 11, s: 1.4, o: 0.6 },
  { x: 93, y: 22, s: 1.2, o: 0.5 },
  { x: 11, y: 34, s: 1, o: 0.35 },
  { x: 26, y: 31, s: 1.2, o: 0.4 },
  { x: 67, y: 30, s: 1, o: 0.4 },
  { x: 89, y: 34, s: 1.5, o: 0.55 },
];

export function HeroAtmosphere() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Deep midnight-navy sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 76% 18%, rgba(56, 98, 158, 0.34) 0%, rgba(11, 20, 36, 0.82) 48%, #04060A 100%)",
        }}
      />

      {/* Starfield */}
      <div className="absolute inset-0">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-sky-100"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.s}px`,
              height: `${star.s}px`,
              opacity: star.o,
              boxShadow: "0 0 6px rgba(186, 230, 253, 0.8)",
            }}
          />
        ))}
      </div>

      {/* Luminous Full Moon in Upper-Right (Financial Suite signature) */}
      <div className="absolute right-[10%] sm:right-[15%] top-[13%] sm:top-[15%]">
        <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full">
          {/* Outer atmospheric moon halo */}
          <div
            className="absolute -inset-24 rounded-full blur-3xl opacity-50"
            style={{
              background:
                "radial-gradient(circle, rgba(186,230,253,0.45) 0%, rgba(56,118,184,0.14) 55%, transparent 75%)",
            }}
          />
          {/* Crisp moon disc */}
          <div
            className="relative w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 35%, #FFFFFF 0%, #E0F2FE 48%, #93C5FD 82%, rgba(147,197,253,0.4) 100%)",
              boxShadow:
                "0 0 38px rgba(186, 230, 253, 0.75), 0 0 90px rgba(125, 211, 252, 0.32)",
            }}
          />
        </div>
      </div>

      {/* Soft drifting cloud bands */}
      <div
        className="absolute top-[16%] left-[5%] w-[55%] h-44 rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(96, 138, 196, 0.42), transparent 70%)",
        }}
      />
      <div
        className="absolute top-[22%] right-[12%] w-[45%] h-52 rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(148, 197, 255, 0.35), transparent 72%)",
        }}
      />

      {/* Atmospheric Layered Obsidian Mountain Silhouettes */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[58vh] min-h-[360px]"
      >
        <defs>
          <linearGradient id="mtn-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A2C46" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#070C15" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="mtn-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121F33" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#05080F" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="mtn-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1320" />
            <stop offset="55%" stopColor="#05080E" />
            <stop offset="100%" stopColor="#04060A" />
          </linearGradient>
          <linearGradient id="mist-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0" />
            <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#04060A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant jagged peaks */}
        <path
          d="M0 370 L110 295 L220 330 L345 230 L470 290 L615 248 L750 310 L910 215 L1045 268 L1190 198 L1330 265 L1440 230 L1440 620 L0 620 Z"
          fill="url(#mtn-far)"
        />

        {/* Moonlight mist ribbon */}
        <rect x="0" y="250" width="1440" height="150" fill="url(#mist-glow)" />

        {/* Mid-ground ridge */}
        <path
          d="M0 410 L140 338 L275 375 L410 310 L560 390 L720 355 L880 395 L1050 318 L1215 365 L1360 305 L1440 340 L1440 620 L0 620 Z"
          fill="url(#mtn-mid)"
        />

        {/* Foreground obsidian valley floor */}
        <path
          d="M0 475 Q260 440 520 478 T1020 468 T1440 482 L1440 620 L0 620 Z"
          fill="url(#mtn-front)"
        />
      </svg>

      {/* Bottom seamless vignette into #04060A */}
      <div
        className="absolute inset-x-0 bottom-0 h-56"
        style={{
          background:
            "linear-gradient(to top, #04060A 12%, rgba(4,6,10,0.72) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
