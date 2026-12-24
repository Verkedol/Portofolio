"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, Percent, Users, X } from "lucide-react";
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
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-white/18 bg-[#241F1B]/92 text-[#F6F4F0] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-[15px] font-medium text-white">
                {targetEo
                  ? `Ajukan Brief ke ${targetEo.company_name}`
                  : "Buat Event Brief (Tender Mini Bandung)"}
              </h2>
              <p className="text-[11px] text-white/55">
                {targetEo
                  ? `Pengajuan langsung · ${targetEo.area}`
                  : "Terima proposal terkurasi dari Verified EO & WO Bandung Raya."}
              </p>
            </div>
          </div>

          <button
            onClick={resetAndClose}
            aria-label="Tutup form event brief"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 hover:bg-white hover:text-[#151210] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {createdBriefId ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-950/70 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              Event Brief Terbit · #{createdBriefId}
            </p>
            <h3 className="mt-2 text-xl font-medium text-white">
              Brief Siap Menerima Proposal EO/WO
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[12.5px] text-white/65">
              {targetEo
                ? `${targetEo.company_name} telah menerima brief Anda.`
                : `Verified EO/WO di area ${area} dapat melihat tender mini ini dan mengirim penawaran di Dashboard Anda.`}
            </p>
            {includeTalentBundle && (
              <div className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-950/60 px-3.5 py-1 text-[11px] text-emerald-300">
                <Percent className="h-3.5 w-3.5" />
                Bundling Talent Aktif · Diskon Paket 5%
              </div>
            )}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href={dashboardHref}
                onClick={resetAndClose}
                className="rounded-full bg-white px-5 py-2.5 text-[12px] font-medium text-[#151210]"
              >
                Buka Dashboard Klien
              </Link>
              <button
                onClick={resetAndClose}
                className="rounded-full border border-white/18 bg-white/8 px-5 py-2.5 text-[12px] text-white/85 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6 text-[12px]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-white/65">Jenis Acara</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
                >
                  {EVENT_TYPES.map((t) => (
                    <option
                      key={t}
                      value={t}
                      className="bg-[#1F1A17] text-white"
                    >
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/65">Area Bandung Raya</label>
                <select
                  value={area}
                  onChange={(e) =>
                    setArea(e.target.value as BandungSpecificArea)
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
                >
                  {SPECIFIC_AREAS.map((a) => (
                    <option
                      key={a}
                      value={a}
                      className="bg-[#1F1A17] text-white"
                    >
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-white/65">Tanggal Acara</label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
                />
              </div>

              <div>
                <label className="block text-white/65">
                  Estimasi Tamu (Pax)
                </label>
                <div className="relative mt-1.5">
                  <Users className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-white/40" />
                  <input
                    type="number"
                    min={20}
                    max={5000}
                    required
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/14 bg-white/6 py-2.5 pl-9 pr-3 text-white outline-none focus:border-white/35"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/65">Rentang Bujet</label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none focus:border-white/35"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option
                      key={b}
                      value={b}
                      className="bg-[#1F1A17] text-white"
                    >
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/65">
                Catatan Kebutuhan & Konsep Acara
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan konsep acara, sound/lighting, dekorasi, atau preferensi venue..."
                className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white placeholder:text-white/35 outline-none focus:border-white/35"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/16 bg-white/7 p-4 transition-colors hover:bg-white/10">
              <input
                type="checkbox"
                checked={includeTalentBundle}
                onChange={(e) => setIncludeTalentBundle(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-white"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-medium text-white">
                    Tambahkan Bundling Talent (Band / MC / DJ)
                  </span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-950/60 px-2 py-0.5 text-[10px] text-emerald-300">
                    Diskon Paket 5%
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/55">
                  EO/WO mengkurasi talent PanggungHub dalam satu tagihan Escrow
                  terpadu.
                </p>
              </div>
            </label>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full border border-white/16 bg-white/6 px-5 py-2 text-white/80 hover:bg-white/12 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-2 font-medium text-[#151210] transition-opacity hover:opacity-92 cursor-pointer"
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
