"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Link as LinkIcon,
  MapPin,
  Send,
  X,
} from "lucide-react";
import type { EventListing } from "@/types/panggunghub";
import { formatIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";

interface ApplyGigModalProps {
  event: EventListing | null;
  onClose: () => void;
  dashboardHref?: string;
}

export function ApplyGigModal({
  event,
  onClose,
  dashboardHref = "/dashboard",
}: ApplyGigModalProps) {
  const { talents, applyToOpenGig } = usePanggungHub();
  const [selectedTalentId, setSelectedTalentId] = useState(
    talents[0]?.id || ""
  );
  const [proposedFee, setProposedFee] = useState(event?.budget || 1800000);
  const [portfolioUrl, setPortfolioUrl] = useState(
    "https://youtube.com/@senjadibraga"
  );
  const [pitchMessage, setPitchMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!event) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen =
      talents.find((t) => t.id === selectedTalentId) || talents[0];
    applyToOpenGig({
      event,
      talentId: chosen.id,
      talentName: chosen.stage_name,
      pitchMessage:
        pitchMessage.trim() ||
        `Halo ${event.creator_name}, kami siap mengisi panggung di ${event.venue} sesuai jadwal.`,
      portfolioUrl: portfolioUrl.trim() || chosen.video_url,
      proposedFee: Number(proposedFee) || event.budget,
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[26px] border border-white/18 bg-[#241F1B]/92 text-[#F6F4F0] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
          <div>
            <span className="rounded-full border border-amber-300/30 bg-amber-950/60 px-2.5 py-0.5 text-[10px] text-amber-200">
              Lamar Open Gig
            </span>
            <h2 className="mt-1 text-[15px] font-medium text-white">
              {event.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup modal lamar gig"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 hover:bg-white hover:text-[#151210] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-950/70 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-medium text-white">
              Lamaran Open Gig Terkirim
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-[12.5px] text-white/65">
              Penawaran Anda sebesar{" "}
              <strong className="font-medium text-white">
                {formatIDR(proposedFee)}
              </strong>{" "}
              telah diterima oleh {event.creator_name}.
            </p>
            <div className="mt-7 flex justify-center gap-2.5">
              <Link
                href={dashboardHref}
                onClick={onClose}
                className="rounded-full bg-white px-5 py-2.5 text-[12px] font-medium text-[#151210]"
              >
                Dashboard Talent
              </Link>
              <button
                onClick={onClose}
                className="rounded-full border border-white/18 bg-white/8 px-5 py-2.5 text-[12px] text-white/85 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6 text-[12px]">
            <div className="space-y-1.5 rounded-2xl border border-white/12 bg-black/25 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-white/85">
                  <MapPin className="h-3.5 w-3.5 text-white/50" />
                  {event.venue} · {event.area}
                </span>
                <span className="font-medium text-white tabular-nums">
                  {formatIDR(event.budget)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {event.event_date} · {event.event_time} · {event.creator_name}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-white/65">
                Kirim Lamaran Sebagai Talent
              </label>
              <select
                value={selectedTalentId}
                onChange={(e) => setSelectedTalentId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
              >
                {talents.map((t) => (
                  <option
                    key={t.id}
                    value={t.id}
                    className="bg-[#1F1A17] text-white"
                  >
                    {t.stage_name} ({t.category} · {t.area})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-white/65">
                  Penawaran Fee (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={250000}
                  step={50000}
                  value={proposedFee}
                  onChange={(e) => setProposedFee(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
                />
              </div>

              <div>
                <label className="block text-white/65">
                  Link Portofolio (YouTube / TikTok / IG)
                </label>
                <div className="relative mt-1.5">
                  <LinkIcon className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-white/40" />
                  <input
                    type="url"
                    required
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="w-full rounded-xl border border-white/14 bg-white/6 py-2.5 pl-9 pr-3 text-white outline-none focus:border-white/35"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-white/65">
                Pesan Penawaran Singkat
              </label>
              <textarea
                rows={3}
                required
                value={pitchMessage}
                onChange={(e) => setPitchMessage(e.target.value)}
                placeholder="Perkenalkan formasi Anda, setlist, dan ketersediaan peralatan..."
                className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white placeholder:text-white/35 outline-none focus:border-white/35"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/16 bg-white/6 px-5 py-2 text-white/80 hover:bg-white/12 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2 font-medium text-[#151210] transition-opacity hover:opacity-92 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Kirim Lamaran
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
