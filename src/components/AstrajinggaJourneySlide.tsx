"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Waves,
  Crosshair,
  Bus,
} from "lucide-react";

const JOURNEY_STOPS = [
  {
    step: "01",
    time: "05.00 – 07.00 WIB",
    location: "Start Bandung & Jabodetabek",
    title: "Penjemputan & Boarding Bus Tour",
    desc: "Bertemu Tour Leader resmi PT. Astrajingga Ceria Wisata. Armada Executive AC siap melaju nyaman menuju dataran tinggi Bandung Selatan (Tol, Parkir & BBM sudah termasuk).",
    image: "/images/astrajingga-offroad.jpg",
    badge: "Departure Point",
    icon: Bus,
  },
  {
    step: "02",
    time: "09.30 – 11.30 WIB",
    location: "Situ Cileunca · 1500 Mdpl",
    title: "Welcome Drink, Team Building & Fun Games",
    desc: "Tiba di tepi Danau Situ Cileunca yang sejuk. Sesi Ice Breaking, Team Building & Fun Games dipandu Instruktur dan Fasilitator profesional lengkap dengan Sound System & Spanduk.",
    image: "/images/astrajingga-hero.jpg",
    badge: "Highland Lake",
    icon: Compass,
  },
  {
    step: "03",
    time: "11.30 – 13.30 WIB",
    location: "Arena Outbound Pangalengan",
    title: "Flying Fox Lintas Danau 200m & Paintball War",
    desc: "Pacu adrenalin meluncur di atas danau sepanjang 200m dan adu strategi tim di arena Paintball War 40 peluru, dilanjutkan makan siang nikmat di Aula Gazebo tepi danau.",
    image: "/images/astrajingga-ridge-thumb.jpg",
    badge: "Adrenaline Zone",
    icon: Crosshair,
  },
  {
    step: "04",
    time: "13.30 – 16.00 WIB",
    location: "Sungai Palayangan · 5Km",
    title: "Rafting Sungai Palayangan & Video Drone",
    desc: "Arung jeram 5Km menyusuri jeram jernih Pangalengan bersama River Guide & Team Rescue bersertifikat. Seluruh momen diabadikan oleh Profesional Photo, Videographer & Video Drone!",
    image: "/images/astrajingga-rafting.jpg",
    badge: "Signature Rapids",
    icon: Waves,
  },
  {
    step: "05",
    time: "18.30 WIB – Day 2",
    location: "Lakeside Glamping Resort",
    title: "Api Unggun, Jagung Bakar & Live Music (2D1N)",
    desc: "Khusus paket 2 Hari 1 Malam: menginap di Glamping Tent tepi danau, makan malam hangat, Api Unggun, Jagung Bakar, Free Flow Teh/Kopi, dan Live Music Electone hingga check-out oleh-oleh Bandung.",
    image: "/images/astrajingga-retreat-hero.jpg",
    badge: "2D1N Highlight",
    icon: Flame,
  },
];

function TourBusIllustration() {
  return (
    <svg
      width="86"
      height="42"
      viewBox="0 0 86 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_6px_12px_rgba(13,79,43,0.45)]"
    >
      {/* Headlight beam */}
      <polygon points="78,21 86,16 86,28" fill="url(#bus-beam)" />
      {/* Bus Chassis */}
      <rect
        x="4"
        y="7"
        width="74"
        height="24"
        rx="7"
        fill="#0D4F2B"
        stroke="#FACC15"
        strokeWidth="2.2"
      />
      {/* Roof luggage bar */}
      <rect x="14" y="3.5" width="44" height="3.5" rx="1.75" fill="#FACC15" />
      {/* Golden side stripe */}
      <rect x="6" y="21" width="70" height="3.5" fill="#FACC15" />
      {/* Windows */}
      <rect x="10" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <rect x="25" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <rect x="40" y="11" width="12" height="8" rx="2" fill="#BAE6FD" />
      <path
        d="M55 11 H69 C72 11 74 13 74 16 V19 H55 V11 Z"
        fill="#E0F2FE"
      />
      {/* Headlight */}
      <circle cx="76" cy="24" r="2.2" fill="#FEF08A" />
      {/* Wheels with spinning hub accent */}
      <circle cx="21" cy="32" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="21" cy="32" r="2.2" fill="#FACC15" />
      <circle cx="61" cy="32" r="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="61" cy="32" r="2.2" fill="#FACC15" />
      <defs>
        <linearGradient id="bus-beam" x1="78" y1="22" x2="86" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF08A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FEF08A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AstrajinggaJourneySlide() {
  const trackSectionRef = useRef<HTMLElement>(null);
  const [manualStop, setManualStop] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackSectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.35,
  });

  // Slide horizontal cards track left -> right as user scrolls down
  const cardsX = useTransform(smoothProgress, [0, 1], ["0%", "-64%"]);
  // Tour bus drives smoothly from 4% to 88% across the scenic route map!
  const busLeft = useTransform(smoothProgress, [0, 1], ["3%", "86%"]);
  const roadProgressWidth = useTransform(smoothProgress, [0, 1], ["6%", "94%"]);

  const scrollToStop = (idx: number) => {
    const clamped = Math.max(0, Math.min(JOURNEY_STOPS.length - 1, idx));
    setManualStop(clamped);
    const el = trackSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetY =
      topAbs + (clamped / (JOURNEY_STOPS.length - 1)) * Math.max(0, maxScroll);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={trackSectionRef}
      id="peta-perjalanan"
      className="relative h-[300vh] w-full bg-[#EAF6EE] border-t border-[#0D4F2B]/10"
    >
      {/* Sticky Full-Screen Horizontal Slide Showcase */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 px-5 sm:px-10">
        {/* Top Row: Heading + Manual Prev/Next Slide Buttons */}
        <div className="max-w-[1360px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-[11px] font-extrabold tracking-[0.16em] uppercase mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Scroll ke Bawah = Slide ke Kanan · Peta Perjalanan</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#0D4F2B]">
              Rute Perjalanan Gathering Pangalengan
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() =>
                scrollToStop((manualStop ?? 0) - 1)
              }
              className="w-10 h-10 rounded-full bg-white hover:bg-[#FACC15] border border-[#0D4F2B]/20 text-[#0D4F2B] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                scrollToStop((manualStop ?? 0) + 1)
              }
              className="w-10 h-10 rounded-full bg-[#0D4F2B] hover:bg-[#093A20] text-[#FACC15] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              aria-label="Slide berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ANIMATED SCENIC ROUTE MAP WITH DRIVING ASTRAJINGGA TOUR BUS */}
        <div className="max-w-[1360px] w-full mx-auto relative py-5">
          {/* Base Dotted Road Track */}
          <div className="relative h-3 rounded-full bg-[#0D4F2B]/15 overflow-hidden">
            <motion.div
              style={{ width: roadProgressWidth }}
              className="h-full rounded-full bg-gradient-to-r from-[#0D4F2B] via-[#15803D] to-[#FACC15]"
            />
          </div>

          {/* Clickable Map Stop Pins */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 sm:px-8 pointer-events-auto">
            {JOURNEY_STOPS.map((stop, idx) => (
              <button
                key={stop.step}
                onClick={() => scrollToStop(idx)}
                className="group flex flex-col items-center cursor-pointer"
              >
                <span className="w-6 h-6 rounded-full bg-white border-[3px] border-[#0D4F2B] group-hover:bg-[#FACC15] flex items-center justify-center text-[9px] font-black text-[#0D4F2B] shadow-md transition-colors">
                  {stop.step}
                </span>
                <span className="hidden md:block text-[10px] font-bold text-[#0D4F2B]/80 mt-1.5 whitespace-nowrap">
                  {stop.location.split("·")[0].trim()}
                </span>
              </button>
            ))}
          </div>

          {/* DRIVING ASTRAJINGGA TOUR BUS (glides right along the road as you scroll/slide!) */}
          <motion.div
            style={{ left: busLeft }}
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 z-20 pointer-events-none"
          >
            <TourBusIllustration />
          </motion.div>
        </div>

        {/* HORIZONTAL SLIDING CARDS TRACK */}
        <div className="w-full overflow-visible">
          <motion.div
            style={{ x: cardsX }}
            className="flex items-stretch gap-6 w-max pl-1 sm:pl-[calc((100vw-1360px)/2)] pr-24"
          >
            {JOURNEY_STOPS.map((stop) => {
              const Icon = stop.icon;
              return (
                <article
                  key={stop.step}
                  className="w-[310px] sm:w-[400px] lg:w-[440px] shrink-0 rounded-[28px] overflow-hidden bg-white border-2 border-[#0D4F2B]/15 shadow-[0_20px_50px_rgba(13,79,43,0.12)] flex flex-col justify-between group"
                >
                  <div className="relative h-44 sm:h-52 overflow-hidden">
                    <img
                      src={stop.image}
                      alt={stop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D4F2B]/80 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FACC15] text-[#0D4F2B] text-[10px] font-black uppercase tracking-wider">
                      STOP {stop.step} · {stop.badge}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
                        {stop.location}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#FEF08A]">
                        <Clock className="w-3 h-3" />
                        {stop.time}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-[#EAF6EE] border border-[#0D4F2B]/15 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#0D4F2B]" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-[#0D4F2B] leading-tight">
                          {stop.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {stop.desc}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Hint */}
        <div className="max-w-[1360px] w-full mx-auto flex items-center justify-between text-xs font-bold text-[#0D4F2B]/70">
          <span>Geser scroll ke bawah untuk melihat perjalanan bus dari Stop 01 → 05</span>
          <a href="#paket" className="text-[#0D4F2B] underline hover:text-[#15803D]">
            Lewati ke Harga Paket ↓
          </a>
        </div>
      </div>
    </section>
  );
}
