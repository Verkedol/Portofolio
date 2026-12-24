"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import {
  BANDUNG_AREAS,
  type BandungSpecificArea,
  type TalentListing,
} from "@/types/panggunghub";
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
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.24 }}
          className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[26px] border border-white/18 bg-[#241F1B]/92 text-[#F6F4F0] shadow-[0_36px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/12 bg-[#241F1B]/90 px-6 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <img
                src={talent.cover_image}
                alt={talent.stage_name}
                className="h-10 w-10 rounded-xl object-cover object-top ring-1 ring-white/15"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[15px] font-medium text-white">
                    {talent.stage_name}
                  </h2>
                  {talent.is_verified && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-950/60 px-2 py-0.5 text-[10px] text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-white/55">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-white/45" />
                    {talent.area}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {talent.rating.toFixed(1)} ({talent.review_count})
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Tutup modal detail talent"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 transition-colors hover:bg-white hover:text-[#151210] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {confirmedId ? (
            <div className="p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-950/70 text-emerald-300">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-emerald-300/90">
                Escrow Terkunci · #{confirmedId}
              </p>
              <h3 className="mt-2 text-2xl font-medium text-white">
                Booking {talent.stage_name} Berhasil
              </h3>
              <p className="mx-auto mt-2 max-w-md text-[12.5px] leading-relaxed text-white/65">
                Dana{" "}
                <strong className="font-medium text-white">
                  {formatIDR(totalAmount)}
                </strong>{" "}
                ditahan aman di Rekber PanggungHub dan dicairkan ke talent
                setelah acara tanggal {eventDate} selesai.
              </p>

              <div className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-white/12 bg-black/25 p-4 text-left text-[12px]">
                <div className="flex justify-between">
                  <span className="text-white/50">Paket</span>
                  <span className="text-white">{activePackage.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Lokasi</span>
                  <span className="text-white">{venueArea}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2">
                  <span className="text-white/50">Status</span>
                  <span className="text-emerald-300">Escrow Ditahan</span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                <Link
                  href={dashboardHref}
                  onClick={onClose}
                  className="rounded-full bg-white px-5 py-2.5 text-[12px] font-medium text-[#151210] hover:opacity-90"
                >
                  Buka Dashboard Klien
                </Link>
                <button
                  onClick={onClose}
                  className="rounded-full border border-white/18 bg-white/8 px-5 py-2.5 text-[12px] text-white/85 hover:bg-white/15 cursor-pointer"
                >
                  Kembali Explore
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
              {/* Left: Video + Bio + Packages */}
              <div className="space-y-5 lg:col-span-7">
                <div className="overflow-hidden rounded-[18px] border border-white/14 bg-black">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] text-white/65">
                    <span className="inline-flex items-center gap-1.5">
                      <PlayCircle className="h-3.5 w-3.5 text-white/80" />
                      Video Portofolio Live
                    </span>
                    <span className="text-white/40">YouTube Embed</span>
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

                <div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-white/18 bg-white/12 px-2.5 py-0.5 text-[10.5px] text-white">
                      {talent.category}
                    </span>
                    {talent.genres.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10.5px] text-white/65"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-white/68">
                    {talent.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Pilih Paket Penampilan
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {talent.packages.map((pkg, idx) => {
                      const active = idx === selectedPkgIndex;
                      return (
                        <button
                          key={pkg.name}
                          type="button"
                          onClick={() => setSelectedPkgIndex(idx)}
                          className={`w-full rounded-[16px] border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? "border-white/55 bg-white/12"
                              : "border-white/12 bg-black/22 hover:border-white/28"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[13px] font-medium text-white">
                                  {pkg.name}
                                </span>
                                <span className="rounded-full bg-white/12 px-2 py-0.5 text-[10px] text-white/75">
                                  {pkg.duration}
                                </span>
                              </div>
                              <ul className="mt-2 space-y-1">
                                {pkg.includes.map((line) => (
                                  <li
                                    key={line}
                                    className="flex items-center gap-1.5 text-[11px] text-white/62"
                                  >
                                    <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="shrink-0 text-right">
                              <div className="text-[13px] font-medium text-white tabular-nums">
                                {formatIDR(pkg.price)}
                              </div>
                              <div className="mt-0.5 text-[10px] text-white/45">
                                {active ? "Terpilih" : "Pilih"}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Escrow Booking Panel */}
              <form
                onSubmit={handleConfirm}
                className="flex flex-col justify-between rounded-[20px] border border-white/14 bg-black/28 p-5 lg:col-span-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-emerald-300">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-[13.5px] font-medium text-white">
                        Booking Sistem Escrow
                      </h3>
                      <p className="text-[10.5px] text-white/50">
                        Rekber aman · biaya layanan transparan 5%
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/65">
                      Tanggal Acara
                    </label>
                    <div className="relative mt-1">
                      <Calendar className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-white/40" />
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-white/14 bg-white/6 py-2 pl-9 pr-3 text-[12px] text-white outline-none focus:border-white/35"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/65">
                      Area Lokasi (Bandung Raya)
                    </label>
                    <select
                      value={venueArea}
                      onChange={(e) =>
                        setVenueArea(e.target.value as BandungSpecificArea)
                      }
                      className="mt-1 w-full rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-[12px] text-white outline-none focus:border-white/35"
                    >
                      {SPECIFIC_AREAS.map((area) => (
                        <option
                          key={area}
                          value={area}
                          className="bg-[#1F1A17] text-white"
                        >
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/65">
                      Catatan Venue / Request Lagu
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Kafe outdoor Braga, setlist akustik hangat..."
                      className="mt-1 w-full rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-[12px] text-white placeholder:text-white/35 outline-none focus:border-white/35"
                    />
                  </div>

                  <div className="space-y-2 rounded-2xl border border-white/12 bg-white/5 p-4 text-[11.5px]">
                    <div className="flex justify-between text-white/65">
                      <span className="truncate pr-2">
                        {activePackage.name}
                      </span>
                      <span className="tabular-nums text-white">
                        {formatIDR(baseAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-white/65">
                      <span>Biaya Layanan Escrow (5%)</span>
                      <span className="tabular-nums text-white">
                        {formatIDR(platformFee)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/12 pt-2.5 text-[13px] font-medium text-white">
                      <span>Total Escrow Ditahan</span>
                      <span className="tabular-nums">
                        {formatIDR(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-[12.5px] font-medium text-[#151210] transition-opacity hover:opacity-92 cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Konfirmasi & Kunci Escrow
                  </button>
                  <p className="mt-2 text-center text-[10px] text-white/45">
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
