"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Instagram,
  Copy,
  Check,
} from "lucide-react";
import { DivergixLogo } from "./DivergixLogo";

const SCOPES = [
  "Web Application",
  "AI Content Creator Agent",
  "Social Media Marketing AI",
  "Auto-Branding & Design HQ",
];

export function ContactFooter() {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText("Verkedel");
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2000);
    } catch {
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2000);
    }
  };

  const whatsappBriefUrl = `https://wa.me/6283177037431?text=${encodeURIComponent(
    `Hi Yusup (DivergixStudio), I'm ${name || "interested"} in ${selectedScope}.${
      brief ? ` Brief: ${brief}` : ""
    }`
  )}`;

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
              <span>Initiate Engagement · Direct HQ</span>
            </div>
            <h2 className="text-[34px] sm:text-[48px] font-normal tracking-[-0.03em] leading-[1.06] text-white">
              Ready to Build Your Next Flagship System?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 max-w-md">
              Reach <span className="text-white font-medium">Yusup Suryadi</span>{" "}
              and the DivergixStudio team directly. We respond within 24 hours
              with architecture direction, AI workflow scope, and sprint timeline.
            </p>

            {/* Direct Contact Channels */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <a
                href="mailto:yusup@divergixstudios.com"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-400/10 border border-sky-300/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    Studio Email
                  </p>
                  <p className="text-xs font-medium text-white truncate group-hover:text-sky-200 transition-colors">
                    yusup@divergixstudios.com
                  </p>
                </div>
              </a>

              <a
                href="mailto:yusup.suryadi27@gmail.com"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-400/10 border border-sky-300/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    Direct Email
                  </p>
                  <p className="text-xs font-medium text-white truncate group-hover:text-sky-200 transition-colors">
                    yusup.suryadi27@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/6283177037431"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-300/35 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-400/10 border border-emerald-300/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    WhatsApp
                  </p>
                  <p className="text-xs font-medium text-white truncate group-hover:text-emerald-200 transition-colors">
                    +62 831-7703-7431
                  </p>
                </div>
              </a>

              <a
                href="https://instagram.com/yusup.suryadi2710"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-300/35 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-400/10 border border-sky-300/20 flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    Instagram
                  </p>
                  <p className="text-xs font-medium text-white truncate group-hover:text-sky-200 transition-colors">
                    @yusup.suryadi2710
                  </p>
                </div>
              </a>
            </div>

            {/* Discord Copy Pill */}
            <div>
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-sky-300/35 text-xs text-slate-200 transition-all cursor-pointer"
              >
                <span className="text-slate-400">Discord:</span>
                <span className="font-medium text-white">Verkedel</span>
                {discordCopied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-sky-300" />
                )}
              </button>
            </div>
          </div>

          {/* Interactive Project Scope Form */}
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-2xl p-8 bg-sky-400/[0.06] border border-sky-300/25 space-y-4">
                <CheckCircle2 className="w-8 h-8 text-sky-300" />
                <h3 className="text-xl font-medium text-white">
                  Brief Ready for Yusup Suryadi
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you{name ? `, ${name}` : ""}. Your inquiry for{" "}
                  <span className="text-white font-medium">{selectedScope}</span>{" "}
                  ({email}) is ready. For the fastest response, send it directly
                  to WhatsApp or email{" "}
                  <span className="text-sky-200">yusup@divergixstudios.com</span>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-metallic inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setBrief("");
                    }}
                    className="text-xs text-sky-300 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Edit brief
                  </button>
                </div>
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
                  placeholder="Briefly describe your web app, AI content/marketing automation, or branding goals..."
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-300/50 transition-colors resize-none"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="btn-metallic inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-[14px] font-semibold tracking-tight cursor-pointer"
                  >
                    <span>Transmit Project Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill inline-flex items-center gap-2 px-5 py-3 rounded-full text-[13px] font-medium text-slate-200 hover:text-white hover:border-emerald-300/35 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-300" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Luxury Footer Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <DivergixLogo />
          <p>
            © {new Date().getFullYear()} DivergixStudio · Yusup Suryadi. Design
            Studio, Web App &amp; AI Agency HQ.
          </p>
        </div>
      </div>
    </footer>
  );
}
