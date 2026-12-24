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
        `Halo ${event.creator_name}, kami siap mengisi panggung di ${event.venue} sesuai jadwal dan kebutuhan acara.`,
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
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-white/80 bg-white/95 shadow-[0_32px_90px_-20px_rgba(30,27,75,0.35)] backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
              Lamar Open Gig
            </span>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              {event.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup modal lamar gig"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              Lamaran Open Gig Terkirim!
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
              Penawaran Anda sebesar{" "}
              <strong className="text-slate-900">
                {formatIDR(proposedFee)}
              </strong>{" "}
              telah masuk ke kotak masuk <strong>{event.creator_name}</strong>.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Link
                href={dashboardHref}
                onClick={onClose}
                className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Pantau di Dashboard Talent
              </Link>
              <button
                onClick={onClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {/* Ringkasan Gig */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 text-xs space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                  {event.venue} · {event.area}
                </span>
                <span className="font-bold text-indigo-700">
                  Bujet: {formatIDR(event.budget)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {event.event_date} · {event.event_time} · Diposting oleh{" "}
                  {event.creator_name}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Kirim Lamaran Sebagai Talent
              </label>
              <select
                value={selectedTalentId}
                onChange={(e) => setSelectedTalentId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                {talents.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.stage_name} ({t.category} · {t.area})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Penawaran Fee (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={250000}
                  step={50000}
                  value={proposedFee}
                  onChange={(e) => setProposedFee(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Link Portofolio (YouTube / TikTok / IG)
                </label>
                <div className="relative mt-1.5">
                  <LinkIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="url"
                    required
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Pesan Penawaran Singkat (Pitch)
              </label>
              <textarea
                rows={3}
                required
                value={pitchMessage}
                onChange={(e) => setPitchMessage(e.target.value)}
                placeholder="Perkenalkan formasi Anda, setlist yang biasa dibawakan, dan ketersediaan peralatan..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Kirim Lamaran Gig
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
