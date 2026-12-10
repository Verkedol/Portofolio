"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  Instagram,
  Globe,
  MapPin,
  Clock,
  Send,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  MessageCircle,
  Music2,
} from "lucide-react";

const SOCIAL_CHANNELS = [
  {
    name: "WhatsApp Hotline Resmi",
    handle: "+62 857-9511-1522",
    desc: "Fast response untuk request penawaran corporate gathering, penyesuaian budget, dan cek ketersediaan tanggal.",
    href: "https://wa.me/6285795111522?text=Halo%20Astrajingga%20Tour%2C%20saya%20ingin%20tanya%20paket%20Gathering%20Pangalengan.",
    cta: "Chat WhatsApp Sekarang",
    icon: MessageCircle,
    accent: "bg-emerald-100 text-[#0D4F2B]",
  },
  {
    name: "Instagram Official",
    handle: "@astrajingga_tour",
    desc: "Dokumentasi foto, video drone rafting Sungai Palayangan, dan keseruan corporate gathering terbaru.",
    href: "https://instagram.com/astrajingga_tour",
    cta: "Buka Instagram",
    icon: Instagram,
    accent: "bg-amber-100 text-[#0D4F2B]",
  },
  {
    name: "TikTok Official",
    handle: "@astrajingga_tour",
    desc: "Highlight video pendek Flying Fox lintas danau, Paintball War, offroad Pangalengan & api unggun 2D1N.",
    href: "https://tiktok.com/@astrajingga_tour",
    cta: "Buka TikTok",
    icon: Music2,
    accent: "bg-sky-100 text-[#0D4F2B]",
  },
  {
    name: "Website Resmi",
    handle: "www.astrajingga-tour.com",
    desc: "Katalog lengkap Bandung Tour, paket wisata perusahaan, sekolah, dan komunitas PT. Astrajingga Ceria Wisata.",
    href: "https://www.astrajingga-tour.com",
    cta: "Kunjungi Website",
    icon: Globe,
    accent: "bg-[#FACC15]/35 text-[#0D4F2B]",
  },
];

export default function AstrajinggaKontakPage() {
  const [company, setCompany] = useState("");
  const [pax, setPax] = useState("35 PAX");
  const [duration, setDuration] = useState("2 Hari 1 Malam (2D1N)");
  const [origin, setOrigin] = useState("Start Bandung (07.00 WIB)");
  const [notes, setNotes] = useState("");

  const handleSendWA = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo PT. Astrajingga Ceria Wisata, saya ingin request penawaran Gathering Pangalengan:\n- Instansi/Nama: ${
      company || "-"
    }\n- Paket: ${duration}\n- Jumlah Peserta: ${pax}\n- Penjemputan: ${origin}${
      notes ? `\n- Catatan/Budget: ${notes}` : ""
    }`;
    window.open(
      `https://wa.me/6285795111522?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-[#F3FAF6] text-[#0D4F2B]">
      {/* Sticky Emerald Header */}
      <header className="sticky top-0 z-50 px-4 sm:px-8 py-3.5 bg-[#0D4F2B]/95 backdrop-blur-xl border-b border-white/15 shadow-md">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/demo/astrajingga-tour"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Katalog</span>
            </Link>
            <span className="hidden sm:inline-block text-xs font-extrabold tracking-[0.12em] uppercase text-white pl-2 border-l border-white/20">
              PT. ASTRAJINGGA{" "}
              <span className="text-[#FACC15]">CERIA WISATA</span>
            </span>
          </div>

          <Link
            href="/#work"
            className="text-xs font-semibold text-emerald-100 hover:text-[#FACC15] transition-colors"
          >
            DivergixStudio HQ
          </Link>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0D4F2B] text-white py-16 sm:py-20 px-5 sm:px-10 border-b-[6px] border-[#FACC15]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/astrajingga-hero.jpg')" }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FACC15] text-[#0D4F2B] text-xs font-black uppercase tracking-[0.14em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kontak Resmi &amp; Sosial Media</span>
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
            Hubungi Astrajingga Tour
          </h1>
          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl leading-relaxed">
            Jika ada yang tidak dimengerti, ada pertanyaan, atau ingin request
            dan menyesuaikan budget Gathering Pangalengan, jangan sungkan
            menghubungi tim kami untuk mendapatkan harga terbaik.
          </p>
        </div>
      </section>

      {/* Main Content: 4 Social & Contact Cards + Custom Request Form */}
      <main className="max-w-[1280px] mx-auto px-5 sm:px-10 py-14 space-y-12">
        {/* 4 Official Channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SOCIAL_CHANNELS.map((ch, idx) => {
            const Icon = ch.icon;
            return (
              <motion.a
                key={ch.name}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className="group rounded-[26px] p-6 bg-white border-2 border-[#0D4F2B]/12 hover:border-[#0D4F2B] shadow-sm hover:shadow-[0_20px_45px_rgba(13,79,43,0.14)] transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl ${ch.accent} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F4C81]">
                    {ch.name}
                  </p>
                  <h2 className="text-lg font-black text-[#0D4F2B] mt-1">
                    {ch.handle}
                  </h2>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {ch.desc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0D4F2B] group-hover:text-[#15803D]">
                  <span>{ch.cta}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </motion.a>
            );
          })}
        </div>

        {/* Custom Budget Request Form + Meeting Points */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSendWA}
            className="lg:col-span-7 rounded-[28px] p-6 sm:p-8 bg-white border-2 border-[#0D4F2B]/15 shadow-sm space-y-5"
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0F4C81]">
                Konsultasi &amp; Custom Budget
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0D4F2B] mt-1">
                Kirim Request Penawaran via WhatsApp
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#0D4F2B] mb-1.5">
                  Nama / Perusahaan
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Maju Bersama"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3FAF6] border border-[#0D4F2B]/20 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#0D4F2B] mb-1.5">
                  Estimasi Peserta
                </label>
                <select
                  value={pax}
                  onChange={(e) => setPax(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3FAF6] border border-[#0D4F2B]/20 text-sm font-semibold"
                >
                  {[
                    "20 PAX",
                    "25 PAX",
                    "30 PAX",
                    "35 PAX",
                    "40 PAX",
                    "45 PAX",
                    "50 PAX",
                    "55+ PAX (Custom)",
                  ].map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#0D4F2B] mb-1.5">
                  Durasi Paket
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3FAF6] border border-[#0D4F2B]/20 text-sm font-semibold"
                >
                  <option>One Day Tour (1D)</option>
                  <option>2 Hari 1 Malam (2D1N)</option>
                  <option>Custom Request</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#0D4F2B] mb-1.5">
                  Titik Penjemputan
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3FAF6] border border-[#0D4F2B]/20 text-sm font-semibold"
                >
                  <option>Start Bandung (07.00 WIB)</option>
                  <option>Start Jabodetabek (05.00 WIB)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#0D4F2B] mb-1.5">
                Catatan Tambahan / Target Budget
              </label>
              <textarea
                rows={3}
                placeholder="Misal: Tambah Kambing Guling, tanggal rencana keberangkatan, atau request aktivitas khusus..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F3FAF6] border border-[#0D4F2B]/20 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#0D4F2B] hover:bg-[#093A20] text-[#FACC15] text-sm font-black shadow-md transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim ke Hotline WA (+62 85795111522)</span>
            </button>
          </form>

          {/* Info Panel */}
          <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-8 bg-[#0D4F2B] text-white border-4 border-[#FACC15] space-y-5">
            <h3 className="text-xl font-black text-[#FACC15]">
              Informasi Penjemputan &amp; Masa Berlaku
            </h3>
            <div className="space-y-4 text-sm text-emerald-50">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Waktu Penjemputan</p>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    Area Bandung: 07.00 WIB · Area Jabodetabek: 05.00 WIB
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Lokasi Gathering</p>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    Situ Cileunca &amp; Sungai Palayangan, Pangalengan, Bandung
                    Selatan (1400–1500 Mdpl).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">
                    Valid s/d 20 Desember 2027 (Low Season)
                  </p>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    Harga mengikat &amp; No Hidden Cost. Tidak berlaku di Musim
                    Liburan Sekolah, Idul Fitri, Natal &amp; Tahun Baru.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-white/15">
                <Phone className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-emerald-200">Hotline 24/7</p>
                  <p className="text-lg font-black text-[#FACC15]">
                    +62 857-9511-1522
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
