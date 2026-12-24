"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
  Users,
  X,
  FileText,
  Percent,
} from "lucide-react";
import {
  BANDUNG_AREAS,
  type BandungSpecificArea,
  type EoProfile,
} from "@/types/panggunghub";
import { usePanggungHub } from "@/lib/panggunghubStore";

interface EventBriefModalProps {
  open: boolean;
  targetEo?: EoProfile | null;
  defaultArea?: BandungSpecificArea;
  onClose: () => void;
  dashboardHref?: string;
}

const SPECIFIC_AREAS = BANDUNG_AREAS.slice(1) as BandungSpecificArea[];
const EVENT_TYPES = [
  "Wedding / Resepsi",
  "Intimate Outdoor Wedding",
  "Corporate Gathering & Outing",
  "Live Music Kafe / Grand Opening",
  "Festival & Pensi Kampus",
  "Brand Activation / Pop-Up",
];
const BUDGET_RANGES = [
  "Rp 10 Jt – Rp 25 Jt",
  "Rp 25 Jt – Rp 50 Jt",
  "Rp 50 Jt – Rp 100 Jt",
  "> Rp 100 Jt (Full Production)",
];

export function EventBriefModal({
  open,
  targetEo,
  defaultArea = "Bandung Pusat & Braga",
  onClose,
  dashboardHref = "/dashboard",
}: EventBriefModalProps) {
  const { createEventBrief } = usePanggungHub();

  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [area, setArea] = useState<BandungSpecificArea>(
    targetEo?.area || defaultArea
  );
  const [eventDate, setEventDate] = useState("2027-03-20");
  const [guestCount, setGuestCount] = useState(150);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [includeTalentBundle, setIncludeTalentBundle] = useState(true);
  const [notes, setNotes] = useState("");
  const [createdBriefId, setCreatedBriefId] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brief = createEventBrief({
      targetEoId: targetEo?.id ?? null,
      targetEoName: targetEo?.company_name,
      eventType,
      area,
      eventDate,
      guestCount,
      budgetRange,
      includeTalentBundle,
      notes:
        notes.trim() ||
        "Mohon kirimkan proposal konsep, estimasi rundown, dan rekomendasi venue Bandung.",
    });
    setCreatedBriefId(brief.id);
  };

  const resetAndClose = () => {
    setCreatedBriefId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={resetAndClose}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/80 bg-white/95 shadow-[0_32px_90px_-20px_rgba(30,27,75,0.35)] backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {targetEo
                  ? `Ajukan Event Brief ke ${targetEo.company_name}`
                  : "Buat Event Brief (Tender Mini Bandung)"}
              </h2>
              <p className="text-xs text-slate-500">
                {targetEo
                  ? `Pengajuan langsung ke Verified Partner · ${targetEo.area}`
                  : "Terima hingga 5 proposal terkurasi dari EO & WO lokal Bandung Raya."}
              </p>
            </div>
          </div>

          <button
            onClick={resetAndClose}
            aria-label="Tutup form event brief"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {createdBriefId ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Event Brief Terbit · #{createdBriefId}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              Brief Anda Siap Menerima Proposal EO/WO!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {targetEo
                ? `${targetEo.company_name} telah menerima notifikasi brief Anda.`
                : `Seluruh Verified EO/WO di area ${area} dapat melihat tender mini ini dan mengirimkan penawaran di Dashboard Anda.`}
            </p>
            {includeTalentBundle && (
              <div className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
                <Percent className="h-3.5 w-3.5" />
                Bundling Talent Aktif — Diskon Paket 5% Terkunci
              </div>
            )}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={dashboardHref}
                onClick={resetAndClose}
                className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Lihat di Dashboard Klien
              </Link>
              <button
                onClick={resetAndClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Jenis Acara
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                >
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Area Bandung Raya
                </label>
                <select
                  value={area}
                  onChange={(e) =>
                    setArea(e.target.value as BandungSpecificArea)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                >
                  {SPECIFIC_AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Tanggal Acara
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Estimasi Tamu (Pax)
                </label>
                <div className="relative mt-1.5">
                  <Users className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="number"
                    min={20}
                    max={5000}
                    required
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Rentang Bujet
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Catatan Kebutuhan & Konsep Acara
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan konsep acara, kebutuhan sound/lighting, dekorasi, atau preferensi venue di Bandung..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Checkbox Bundling Talent Diskon 5% */}
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 transition-colors hover:bg-indigo-50">
              <input
                type="checkbox"
                checked={includeTalentBundle}
                onChange={(e) => setIncludeTalentBundle(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-indigo-950">
                    Tambahkan Bundling Talent (Band / MC / DJ)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    <Sparkles className="h-3 w-3" />
                    Diskon Paket 5%
                  </span>
                </div>
                <p className="mt-1 text-xs text-indigo-900/70">
                  EO/WO akan mengkurasi talent PanggungHub yang selaras dengan
                  konsep acara Anda dalam satu tagihan Escrow terpadu.
                </p>
              </div>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:from-indigo-700 hover:to-violet-700 cursor-pointer"
              >
                Kirim Event Brief
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
