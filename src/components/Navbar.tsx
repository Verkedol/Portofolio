"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Menu, X } from "lucide-react";
import { DivergixLogo } from "./DivergixLogo";

const NAV_ITEMS = [
  { id: "studio", label: "Studio" },
  { id: "capabilities", label: "Capabilities" },
  { id: "work", label: "Work" },
  { id: "founder", label: "Founder" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("studio");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => {
      if (sec) observer.observe(sec);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-5 pb-4 bg-gradient-to-b from-[#04060A]/85 via-[#04060A]/35 to-transparent pointer-events-none">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <a
          href="#studio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("studio");
          }}
          className="pointer-events-auto group flex items-center py-1.5"
        >
          <DivergixLogo />
        </a>

        {/* Center: Floating Frosted Dark Pill Nav (Financial Suite Signature) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex pointer-events-auto items-center gap-1 p-1.5 rounded-full glass-pill"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors cursor-pointer ${
                  isActive ? "text-[#05070C]" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_14px_rgba(255,255,255,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Utility & Primary White Pill CTA */}
        <div className="hidden md:flex pointer-events-auto items-center gap-2.5">
          <a
            href="#founder"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("founder");
            }}
            className="glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-slate-200 hover:text-white hover:border-white/25 transition-all"
          >
            <User className="w-3.5 h-3.5 text-sky-300/80" />
            <span>HQ Profile</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white text-[#05070C] text-[13px] font-semibold tracking-tight hover:bg-slate-100 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.2)]"
          >
            Start Project
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden pointer-events-auto glass-pill p-2.5 rounded-full text-white"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden pointer-events-auto mt-3 p-4 rounded-3xl glass-pill flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                active === item.id
                  ? "bg-white text-[#05070C]"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="mt-2 w-full text-center py-2.5 rounded-2xl bg-white text-[#05070C] text-sm font-semibold"
          >
            Start Project
          </a>
        </motion.div>
      )}
    </header>
  );
}
