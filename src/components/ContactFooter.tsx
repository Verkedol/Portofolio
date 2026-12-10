"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { DivergixLogo } from "./DivergixLogo";

const SCOPES = [
  "Web Application",
  "AI Agency & Agents",
  "Design System",
  "Full Product HQ",
];

export function ContactFooter() {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 px-5 sm:px-10 bg-[#04060A] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle radial top glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(125,211,252,0.45), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Main Inquiry Glass Card */}
        <div className="rounded-[30px] p-7 sm:p-12 lg:p-14 bg-white/[0.025] border border-white/10 backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[12px] tracking-[0.22em] text-sky-300/85 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
              <span>Initiate Engagement</span>
            </div>
            <h2 className="text-[34px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
              Ready to Build Your Next Flagship System?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-md">
              Tell us what you are building. DivergixStudio responds within 24
              hours with architecture direction, timeline, and a focused sprint
              plan.
            </p>
            <div className="pt-2 flex items-center gap-2.5 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-sky-300" />
              <span>hello@divergixstudio.com</span>
            </div>
          </div>

          {/* Interactive Project Scope Form */}
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-2xl p-8 bg-sky-400/[0.06] border border-sky-300/25 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-sky-300" />
                <h3 className="text-xl font-medium text-white">
                  Brief Received at DivergixStudio HQ
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you{name ? `, ${name}` : ""}. Your inquiry for{" "}
                  <span className="text-white font-medium">{selectedScope}</span>{" "}
                  has been logged. We will reach out to{" "}
                  <span className="text-sky-200">{email}</span> shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setBrief("");
                  }}
                  className="mt-2 text-xs text-sky-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] tracking-[0.2em] uppercase text-slate-400 mb-2.5">
                    Select Focus Area
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((scope) => {
                      const active = selectedScope === scope;
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => setSelectedScope(scope)}
                          className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? "bg-white text-[#05070C]"
                              : "bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-300/50 transition-colors"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-300/50 transition-colors"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Briefly describe your web app, AI workflow, or timeline..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-300/50 transition-colors resize-none"
                />

                <button
                  type="submit"
                  className="btn-metallic w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-[14px] font-semibold tracking-tight cursor-pointer"
                >
                  <span>Transmit Project Brief</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Luxury Footer Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <DivergixLogo />
          <p>© {new Date().getFullYear()} DivergixStudio. Design Studio, Web App &amp; AI Agency HQ.</p>
        </div>
      </div>
    </footer>
  );
}
