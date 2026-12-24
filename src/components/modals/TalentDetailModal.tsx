"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCircle2,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Star,
  X,
  Calendar,
  Sparkles,
} from "lucide-react";
import { BANDUNG_AREAS, type BandungSpecificArea, type TalentListing } from "@/types/panggunghub";
import { formatIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";

interface TalentDetailModalProps {
  talent: TalentListing | null;
  onClose: () => void;
  dashboardHref?: string;
}

const SPECIFIC_AREAS = BANDUNG_AREAS.slice(1) as BandungSpecificArea[];

export function TalentDetailModal({
  talent,
  onClose,
  dashboardHref = "/dashboard",
}: TalentDetailModalProps) {
  const { createBooking } = usePanggungHub();
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const [eventDate, setEventDate] = useState("2027-02-14");
  const [venueArea, setVenueArea] = useState<BandungSpecificArea>(
    talent?.area || "Bandung Pusat & Braga"
  );
  const [notes, setNotes] = useState("");
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const activePackage = useMemo(() => {
    if (!talent) return null;
    return talent.packages[selectedPkgIndex] || talent.packages[0];
  }, [talent, selectedPkgIndex]);

  const baseAmount = activePackage?.price || talent?.base_price || 0;
  const platformFee = Math.round(baseAmount * 0.05);
  const totalAmount = baseAmount + platformFee;

  if (!talent || !activePackage) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const record = createBooking({
      talent,
      packageName: activePackage.name,
      baseAmount,
      eventDate,
      venueArea,
      notes: notes.trim() || "Booking melalui PanggungHub Escrow Aman.",
    });
    setConfirmedId(record.id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/55 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-white/75 bg-white/95 shadow-[0_32px_90px_-20px_rgba(30,27,75,0.38)] backdrop-blur-2xl"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <img
                src={talent.cover_image}
                alt={talent.stage_name}
                className="h-10 w-10 rounded-xl object-cover shadow-sm"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-slate-900">
                    {talent.stage_name}
                  </h2>
                  {talent.is_verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-indigo-500" />
                    {talent.area}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {talent.rating.toFixed(1)} ({talent.review_count} ulasan)
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Tutup modal detail talent"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {confirmedId ? (
            <div className="p-8 text-center sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                Dana Escrow Terkunci · #{confirmedId}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                Booking {talent.stage_name} Berhasil!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Dana sebesar{" "}
                <strong className="text-slate-900">
                  {formatIDR(totalAmount)}
                </strong>{" "}
                ditahan aman di Rekening Bersama PanggungHub dan baru dicairkan
                ke talent setelah acara tanggal <strong>{eventDate}</strong>{" "}
                selesai.
              </p>

              <div className="mx-auto mt-6 max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Paket Dipilih</span>
                  <span className="font-medium text-slate-900">
                    {activePackage.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Area Acara</span>
                  <span className="font-medium text-slate-900">
                    {venueArea}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span className="text-slate-500">Status Escrow</span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-700">
                    Escrow Ditahan (Rekber Aman)
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={dashboardHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-700 transition-colors"
                >
                  Pantau di Dashboard Klien
                </Link>
                <button
                  onClick={onClose}
                  className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Kembali Explore
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
              {/* Left: Video Portofolio + Bio + Daftar Paket */}
              <div className="space-y-5 lg:col-span-7">
                {/* Embedded Video Portofolio */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                  <div className="flex items-center justify-between bg-slate-950 px-4 py-2 text-[11px] text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <PlayCircle className="h-3.5 w-3.5 text-indigo-400" />
                      Video Portofolio Live Performance
                    </span>
                    <span className="text-slate-400">YouTube Embed</span>
                  </div>
                  <div className="aspect-video w-full">
                    <iframe
                      src={talent.video_url}
                      title={`Portofolio ${talent.stage_name}`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>

                {/* Bio & Genre Chips */}
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                      {talent.category}
                    </span>
                    {talent.genres.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {talent.bio}
                  </p>
                </div>

                {/* Daftar Paket Penampilan */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Pilih Paket Penampilan
                  </h3>
                  <div className="mt-3 space-y-3">
                    {talent.packages.map((pkg, idx) => {
                      const active = idx === selectedPkgIndex;
                      return (
                        <button
                          key={pkg.name}
                          type="button"
                          onClick={() => setSelectedPkgIndex(idx)}
                          className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? "border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-500/20"
                              : "border-slate-200 bg-white hover:border-indigo-300"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900">
                                  {pkg.name}
                                </span>
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                                  {pkg.duration}
                                </span>
                              </div>
                              <ul className="mt-2 space-y-1">
                                {pkg.includes.map((line) => (
                                  <li
                                    key={line}
                                    className="flex items-center gap-1.5 text-xs text-slate-600"
                                  >
                                    <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="text-sm font-bold text-indigo-700">
                                {formatIDR(pkg.price)}
                              </div>
                              <div className="mt-1 text-[10px] font-medium text-slate-400">
                                {active ? "Terpilih" : "Klik pilih"}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Form Booking & Simulasi Escrow (Rekber Aman) */}
              <form
                onSubmit={handleConfirm}
                className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/60 via-white to-white p-5 lg:col-span-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Booking Sistem Escrow
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Rekber Aman — dana cair setelah manggung selesai
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Tanggal Acara
                    </label>
                    <div className="relative mt-1">
                      <Calendar className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Area Lokasi Acara (Bandung Raya)
                    </label>
                    <select
                      value={venueArea}
                      onChange={(e) =>
                        setVenueArea(e.target.value as BandungSpecificArea)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                      {SPECIFIC_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700">
                      Catatan Venue / Request Lagu
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Kafe outdoor di Jl. Braga, butuh setlist akustik santai & 2 lagu request."
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>

                  {/* Escrow Cost Breakdown */}
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="truncate pr-2">
                        {activePackage.name}
                      </span>
                      <span className="font-medium text-slate-900 tabular-nums">
                        {formatIDR(baseAmount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        Biaya Layanan Escrow (5%)
                        <Sparkles className="h-3 w-3 text-indigo-500" />
                      </span>
                      <span className="font-medium text-slate-900 tabular-nums">
                        {formatIDR(platformFee)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-2.5 text-sm font-bold text-slate-900">
                      <span>Total Escrow Ditahan</span>
                      <span className="text-indigo-700 tabular-nums">
                        {formatIDR(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-700 hover:to-violet-700 cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Konfirmasi & Kunci Escrow
                  </button>
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    100% refund otomatis bila talent membatalkan sepihak.
                  </p>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
