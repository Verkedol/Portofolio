"use client";

import React from "react";

interface DivergixLogoProps {
  compact?: boolean;
  className?: string;
}

export function DivergixMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tilted 4-facet diverging crystalline diamond mark */}
      <path
        d="M18 3L25.5 10.5L18 18L10.5 10.5L18 3Z"
        fill="url(#dvx-top)"
      />
      <path
        d="M27.5 12.5L33 18L27.5 23.5L22 18L27.5 12.5Z"
        fill="url(#dvx-right)"
      />
      <path
        d="M8.5 12.5L14 18L8.5 23.5L3 18L8.5 12.5Z"
        fill="url(#dvx-left)"
      />
      <path
        d="M18 19.5L24.5 26L18 33L11.5 26L18 19.5Z"
        fill="url(#dvx-bottom)"
      />
      <defs>
        <linearGradient id="dvx-top" x1="18" y1="3" x2="18" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id="dvx-right" x1="22" y1="12.5" x2="33" y2="23.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#7DD3FC" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="dvx-left" x1="3" y1="12.5" x2="14" y2="23.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#94A3B8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="dvx-bottom" x1="18" y1="19.5" x2="18" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#64748B" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DivergixLogo({ compact = false, className = "" }: DivergixLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <DivergixMark className="w-6 h-6 shrink-0 drop-shadow-[0_0_12px_rgba(125,211,252,0.4)]" />
      {!compact && (
        <span className="text-[13px] font-semibold tracking-[0.22em] text-white uppercase">
          DIVERGIX<span className="text-slate-400 font-normal">STUDIO</span>
        </span>
      )}
    </span>
  );
}
