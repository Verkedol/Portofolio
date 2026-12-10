"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Car,
  Users,
  Fuel,
  Calendar,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

interface Vehicle {
  id: string;
  name: string;
  category: "MPV" | "SUV" | "City Car" | "VIP / Bus" | "Motor";
  seats: string;
  transmission: string;
  dailyRate: number;
  rating: string;
  badge: string;
  accentBg: string;
}

const FLEET: Vehicle[] = [
  {
    id: "v1",
    name: "Toyota Innova Zenix Hybrid",
    category: "MPV",
    seats: "7 Kursi",
    transmission: "CVT Hybrid",
    dailyRate: 750000,
    rating: "4.9",
    badge: "Most Booked",
    accentBg: "from-[#0D9488]/20 to-[#115E59]/10",
  },
  {
    id: "v2",
    name: "Mitsubishi Pajero Sport VRZ",
    category: "SUV",
    seats: "7 Kursi",
    transmission: "AT Diesel Turbo",
    dailyRate: 1150000,
    rating: "5.0",
    badge: "VIP Overland",
    accentBg: "from-[#EA580C]/20 to-[#9A3412]/10",
  },
  {
    id: "v3",
    name: "Toyota Alphard HEV Executive",
    category: "VIP / Bus",
    seats: "6 Pilot Seat",
    transmission: "Hybrid AT",
    dailyRate: 2850000,
    rating: "5.0",
    badge: "Wedding & CEO",
    accentBg: "from-[#1C1917]/20 to-[#44403C]/10",
  },
  {
    id: "v4",
    name: "Honda Brio RS / Toyota Raize",
    category: "City Car",
    seats: "5 Kursi",
    transmission: "Matic Irit",
    dailyRate: 375000,
    rating: "4.8",
    badge: "Best Value",
    accentBg: "from-[#0284C7]/20 to-[#0369A1]/10",
  },
  {
    id: "v5",
    name: "Toyota HiAce Premio Luxury",
    category: "VIP / Bus",
    seats: "14 Kursi",
    transmission: "Manual Diesel",
    dailyRate: 1450000,
    rating: "4.9",
    badge: "Rombongan Tour",
    accentBg: "from-[#0D9488]/20 to-[#0F766E]/10",
  },
  {
    id: "v6",
    name: "Yamaha NMAX / Honda PCX 160",
    category: "Motor",
    seats: "2 Helm SNI",
    transmission: "Matic ABS",
    dailyRate: 145000,
    rating: "4.9",
    badge: "City Touring",
    accentBg: "from-[#F59E0B]/25 to-[#D97706]/10",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function RentalKendaraanDemoPage() {
  const [cat, setCat] = useState<string>("Semua");
  const [days, setDays] = useState(3);
  const [withDriver, setWithDriver] = useState(false);
  const [pickupPoint, setPickupPoint] = useState("Stasiun KCIC Whoosh Padalarang");

  const visibleFleet =
    cat === "Semua" ? FLEET : FLEET.filter((v) => v.category === cat);

  const driverFeePerDay = 250000;

  return (
    <div className="min-h-screen bg-[#FDF8F1] text-[#1C1917] selection:bg-[#0D9488]/20">
      {/* Coastal Travel Header */}
      <header className="sticky top-0 z-40 bg-[#FDF8F1]/92 backdrop-blur-md border-b border-stone-200 px-5 sm:px-10 py-3.5">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-200/70 hover:bg-stone-200 text-xs font-bold text-[#1C1917]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>DivergixStudio HQ</span>
          </Link>

          <span className="text-lg sm:text-xl font-black tracking-tight text-[#0D9488]">
            voyager<span className="text-[#1C1917]">fleet.</span>
          </span>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488]">
            <ShieldCheck className="w-4 h-4" />
            All-Risk Insurance · Antar 24 Jam
          </span>
        </div>
      </header>

      {/* TURO / AIRBNB-STYLE FLEET EXPLORER SEARCH BAR HERO */}
      <section className="bg-gradient-to-b from-[#0D9488] to-[#0F766E] text-white px-5 sm:px-10 pt-12 pb-16">
        <div className="max-w-[1280px] mx-auto space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDF8F1]/20 text-xs font-bold uppercase tracking-wider text-teal-50">
              Rental Mobil &amp; Motor Premium · Bandung &amp; Sekitarnya
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.06]">
              Sewa Armada Tahun Muda, Diantar Langsung ke Lokasi Anda.
            </h1>
          </div>

          {/* Interactive Booking Filter Bar */}
          <div className="rounded-3xl p-5 sm:p-6 bg-[#FDF8F1] text-[#1C1917] shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-stone-500 mb-1.5">
                Titik Antar / Jemput
              </label>
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-stone-200">
                <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                <select
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  className="w-full text-xs font-bold bg-transparent focus:outline-none"
                >
                  <option>Stasiun KCIC Whoosh Padalarang</option>
                  <option>Stasiun Bandung / Hotel Pusat Kota</option>
                  <option>Bandara Husein / Kertajati</option>
                  <option>Ambil Sendiri di Pool Voyager</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="flex justify-between text-[10px] font-extrabold uppercase tracking-wider text-stone-500 mb-1.5">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#0D9488]" /> Durasi Sewa
                </span>
                <span className="text-[#EA580C] font-black">{days} Hari</span>
              </div>
              <input
                type="range"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value, 10))}
                className="w-full accent-[#0D9488] cursor-pointer"
              />
            </div>

            <div className="md:col-span-4">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-stone-500 mb-1.5">
                Layanan Pengemudi
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setWithDriver(false)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    !withDriver
                      ? "bg-[#0D9488] text-white border-[#0D9488]"
                      : "bg-white text-stone-600 border-stone-200"
                  }`}
                >
                  Lepas Kunci
                </button>
                <button
                  onClick={() => setWithDriver(true)}
                  className={`py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    withDriver
                      ? "bg-[#EA580C] text-white border-[#EA580C]"
                      : "bg-white text-stone-600 border-stone-200"
                  }`}
                >
                  + Sopir (+250k/hr)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-VEHICLE VISUAL FLEET GALLERY */}
      <main className="max-w-[1280px] mx-auto px-5 sm:px-10 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-black">
            Galeri Armada Tersedia ({visibleFleet.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {["Semua", "MPV", "SUV", "City Car", "VIP / Bus", "Motor"].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  cat === c
                    ? "bg-[#1C1917] text-white border-[#1C1917]"
                    : "bg-white text-stone-700 border-stone-200 hover:border-[#0D9488]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFleet.map((v) => {
            const perDay =
              v.dailyRate + (withDriver && v.category !== "Motor" ? driverFeePerDay : 0);
            const totalForDays = perDay * days;
            const waBooking = `Halo Voyager Fleet, saya ingin sewa:\n- Unit: ${
              v.name
            }\n- Layanan: ${
              withDriver && v.category !== "Motor"
                ? "Dengan Sopir"
                : "Lepas Kunci"
            }\n- Durasi: ${days} Hari\n- Titik Antar: ${pickupPoint}\n- Total Estimasi: ${formatIDR(
              totalForDays
            )}`;

            return (
              <motion.article
                key={v.id}
                whileHover={{ y: -5 }}
                className="rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`relative h-44 bg-gradient-to-br ${v.accentBg} flex flex-col items-center justify-center p-5`}
                  >
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white text-[#1C1917] text-[10px] font-black shadow-sm">
                      {v.badge}
                    </span>
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1C1917] text-[#FACC15] text-[10px] font-bold">
                      <Star className="w-3 h-3 fill-[#FACC15]" /> {v.rating}
                    </span>
                    <Car className="w-16 h-16 text-[#1C1917]/85" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-stone-600 mt-2">
                      {v.category} · 2024/2025 UNIT
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-black text-[#1C1917]">
                      {v.name}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-stone-500 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#0D9488]" />{" "}
                        {v.seats}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Fuel className="w-3.5 h-3.5 text-[#0D9488]" />{" "}
                        {v.transmission}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-stone-100 space-y-3">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[11px] text-stone-500">
                        {formatIDR(perDay)} / hari
                      </p>
                      <p className="text-xl font-black text-[#0D9488]">
                        {formatIDR(totalForDays)}
                        <span className="text-xs font-semibold text-stone-500">
                          {" "}
                          ({days} hr)
                        </span>
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/6283177037431?text=${encodeURIComponent(
                      waBooking
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-[#1C1917] hover:bg-[#0D9488] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Booking Unit Ini via WA</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
