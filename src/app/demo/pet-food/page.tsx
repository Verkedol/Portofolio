"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Cat,
  Heart,
  Sparkles,
  Plus,
  Minus,
  ShoppingCart,
  Phone,
  Scale,
  CheckCircle2,
} from "lucide-react";

interface CatProduct {
  id: string;
  name: string;
  lifeStage: "Kitten" | "Adult" | "Indoor" | "Treats";
  flavor: string;
  weight: string;
  protein: string;
  price: number;
  cardBg: string;
  badgeColor: string;
}

const CAT_PRODUCTS: CatProduct[] = [
  {
    id: "p1",
    name: "Wild Salmon & Taurine Kibble",
    lifeStage: "Adult",
    flavor: "Norwegian Salmon + Pumpkin",
    weight: "2 Kg",
    protein: "42% Protein",
    price: 185000,
    cardBg: "bg-[#FEF08A]/45",
    badgeColor: "bg-[#3B0764] text-[#FEF08A]",
  },
  {
    id: "p2",
    name: "Kitten First Growth Colostrum",
    lifeStage: "Kitten",
    flavor: "Chicken Breast + Goat Milk",
    weight: "1.5 Kg",
    protein: "44% Protein",
    price: 165000,
    cardBg: "bg-[#EDE9FE]",
    badgeColor: "bg-[#FB7185] text-white",
  },
  {
    id: "p3",
    name: "Indoor Hairball & Urinary Care",
    lifeStage: "Indoor",
    flavor: "Ocean Tuna + Cranberry",
    weight: "2 Kg",
    protein: "40% Protein",
    price: 198000,
    cardBg: "bg-[#FFE4E6]",
    badgeColor: "bg-[#0F766E] text-white",
  },
  {
    id: "p4",
    name: "Creamy Tuna Broth Wet Pouch",
    lifeStage: "Adult",
    flavor: "Skipjack Tuna · Box Isi 12",
    weight: "12 × 85g",
    protein: "82% Moisture",
    price: 132000,
    cardBg: "bg-[#DCFCE7]",
    badgeColor: "bg-[#3B0764] text-white",
  },
  {
    id: "p5",
    name: "Freeze-Dried Chicken Cubes",
    lifeStage: "Treats",
    flavor: "100% Pure Chicken Breast",
    weight: "120 g",
    protein: "80% Protein",
    price: 89000,
    cardBg: "bg-[#FFEDD5]",
    badgeColor: "bg-[#C2410C] text-white",
  },
  {
    id: "p6",
    name: "Hairball Paste + Catnip Crunch",
    lifeStage: "Treats",
    flavor: "Organic Catnip + Malt",
    weight: "180 g",
    protein: "Omega 3+6",
    price: 75000,
    cardBg: "bg-[#E0F2FE]",
    badgeColor: "bg-[#0369A1] text-white",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function PetFoodDemoPage() {
  const [stageFilter, setStageFilter] = useState<string>("Semua");
  const [catWeightKg, setCatWeightKg] = useState(4.2);
  const [isSubscription, setIsSubscription] = useState(true);
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p4: 1 });

  const dailyGrams = Math.round(catWeightKg * 14.5);
  const monthlyKg = ((dailyGrams * 30) / 1000).toFixed(1);

  const visibleProducts =
    stageFilter === "Semua"
      ? CAT_PRODUCTS
      : CAT_PRODUCTS.filter((p) => p.lifeStage === stageFilter);

  const discount = isSubscription ? 0.85 : 1;
  const cartEntries = CAT_PRODUCTS.map((p) => ({
    p,
    qty: cart[p.id] || 0,
    finalPrice: Math.round(p.price * discount),
  })).filter((e) => e.qty > 0);

  const cartTotal = cartEntries.reduce(
    (sum, e) => sum + e.finalPrice * e.qty,
    0
  );

  const waText = `Halo PURRA Cat Nutrition! Saya ingin pesan (${
    isSubscription ? "Langganan Hemat -15%" : "Beli Satuan"
  }):\n${cartEntries
    .map((e) => `- ${e.qty}× ${e.p.name} (${formatIDR(e.finalPrice * e.qty)})`)
    .join("\n")}\nTotal: ${formatIDR(cartTotal)}`;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#3B0764] selection:bg-[#FEF08A]">
      {/* Playful Pastel Top Nav */}
      <header className="sticky top-0 z-40 bg-[#FFFDF7]/90 backdrop-blur-lg border-b-2 border-[#3B0764]/10 px-5 sm:px-10 py-3.5">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EDE9FE] hover:bg-[#DDD6FE] text-xs font-extrabold text-[#3B0764]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Divergix HQ</span>
          </Link>

          <span className="inline-flex items-center gap-2 text-2xl font-black tracking-tight text-[#3B0764]">
            <Cat className="w-6 h-6 text-[#FB7185]" />
            <span>purra!</span>
          </span>

          <a
            href="#checkout-bar"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3B0764] text-[#FEF08A] text-xs font-black shadow-md"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>
              {cartEntries.reduce((s, e) => s + e.qty, 0)} Pack ·{" "}
              {formatIDR(cartTotal)}
            </span>
          </a>
        </div>
      </header>

      {/* PLAYFUL PASTEL HERO + INTERACTIVE CAT WEIGHT PORTION CALCULATOR */}
      <section className="bg-gradient-to-br from-[#FEF08A]/55 via-[#EDE9FE]/70 to-[#FFE4E6]/70 border-b-2 border-[#3B0764]/10 px-5 sm:px-10 py-14">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <motion.span
              initial={{ rotate: -4, scale: 0.85 }}
              animate={{ rotate: -2, scale: 1 }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FB7185] text-white text-xs font-black uppercase tracking-wider shadow-sm"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>100% Grain-Free · Vet Formulated</span>
            </motion.span>

            <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] leading-[1.02] text-[#3B0764]">
              Bulu Makin Lebat,
              <span className="block text-[#FB7185]">Anabul Makin Sehat!</span>
            </h1>

            <p className="text-sm sm:text-base text-[#3B0764]/80 font-medium max-w-lg leading-relaxed">
              Pakan kucing artisan berbahan salmon segar, kolostrum &amp; taurin
              alami. Hitung takaran gram harian anabul Anda dan pilih varian di
              galeri produk kami!
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#galeri-pakan"
                className="px-7 py-3.5 rounded-full bg-[#3B0764] hover:bg-[#581C87] text-[#FEF08A] text-sm font-black shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Lihat 6 Varian Pakan ↓
              </a>
              <button
                onClick={() => setIsSubscription((v) => !v)}
                className={`px-5 py-3.5 rounded-full border-2 border-[#3B0764] text-xs font-black cursor-pointer transition-colors ${
                  isSubscription
                    ? "bg-[#FEF08A] text-[#3B0764]"
                    : "bg-white text-[#3B0764]"
                }`}
              >
                {isSubscription
                  ? "✓ Mode Langganan Hemat -15% Aktif"
                  : "Aktifkan Diskon Langganan -15%"}
              </button>
            </div>
          </div>

          {/* Interactive Cat Weight Slider Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="lg:col-span-6 rounded-[34px] p-6 sm:p-8 bg-white border-4 border-[#3B0764] shadow-[10px_10px_0px_#3B0764] space-y-5"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FB7185]">
                <Scale className="w-4 h-4" />
                <span>Kalkulator Takaran Harian Anabul</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FEF08A] text-xs font-black">
                {catWeightKg.toFixed(1)} Kg
              </span>
            </div>

            <div>
              <label className="block text-sm font-extrabold mb-2">
                Geser Berat Badan Kucing Anda:
              </label>
              <input
                type="range"
                min="1.5"
                max="8.5"
                step="0.1"
                value={catWeightKg}
                onChange={(e) => setCatWeightKg(parseFloat(e.target.value))}
                className="w-full accent-[#FB7185] cursor-pointer h-3 rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-bold text-[#3B0764]/60 mt-1">
                <span>1.5 Kg (Kitten)</span>
                <span>4.5 Kg (Adult)</span>
                <span>8.5 Kg (Maine Coon)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#EDE9FE] border-2 border-[#3B0764]/15">
                <p className="text-xs font-bold text-[#3B0764]/70">
                  Porsi Harian Ideal
                </p>
                <p className="text-3xl font-black text-[#3B0764] mt-1">
                  {dailyGrams}g{" "}
                  <span className="text-xs font-bold">/ hari</span>
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#FEF08A]/70 border-2 border-[#3B0764]/15">
                <p className="text-xs font-bold text-[#3B0764]/70">
                  Kebutuhan / Bulan
                </p>
                <p className="text-3xl font-black text-[#3B0764] mt-1">
                  {monthlyKg}{" "}
                  <span className="text-xs font-bold">Kg / bln</span>
                </p>
              </div>
            </div>

            <p className="text-xs font-semibold text-[#3B0764]/75 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FB7185] shrink-0" />
              <span>
                Rekomendasi: <strong>{Math.ceil(Number(monthlyKg) / 2)} Pack</strong>{" "}
                Purra 2Kg per bulan (hemat 15% dengan Auto-Refill!).
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT GALLERY: 6 CAT NUTRITION VARIANTS */}
      <section id="galeri-pakan" className="max-w-[1320px] mx-auto px-5 sm:px-10 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#FB7185]">
              Galeri Pakan &amp; Snack Kucing
            </p>
            <h2 className="text-3xl sm:text-4xl font-black mt-1">
              Pilih Formula Favorit Anabul
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Semua", "Kitten", "Adult", "Indoor", "Treats"].map((st) => (
              <button
                key={st}
                onClick={() => setStageFilter(st)}
                className={`px-4 py-2 rounded-full text-xs font-black border-2 border-[#3B0764] cursor-pointer transition-all ${
                  stageFilter === st
                    ? "bg-[#3B0764] text-[#FEF08A]"
                    : "bg-white text-[#3B0764] hover:bg-[#FEF08A]/50"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((item) => {
            const qty = cart[item.id] || 0;
            const finalPrice = Math.round(item.price * discount);
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -5 }}
                className={`rounded-[30px] p-5 border-3 border-[#3B0764] shadow-[6px_6px_0px_#3B0764] flex flex-col justify-between gap-4 ${item.cardBg}`}
              >
                <div>
                  {/* Stylized Visual Cat Food Pouch Packaging */}
                  <div className="relative h-44 rounded-2xl bg-white/85 border-2 border-[#3B0764]/15 flex flex-col items-center justify-center p-4 mb-4">
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${item.badgeColor}`}
                    >
                      {item.lifeStage} · {item.protein}
                    </span>
                    <div className="w-24 h-28 rounded-2xl border-2 border-[#3B0764] bg-gradient-to-b from-white to-[#FEF08A]/50 flex flex-col items-center justify-center shadow-md">
                      <Cat className="w-9 h-9 text-[#3B0764]" />
                      <span className="text-[10px] font-black uppercase mt-1">
                        purra!
                      </span>
                      <span className="text-[9px] font-bold text-[#FB7185]">
                        {item.weight}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-black leading-snug">{item.name}</h3>
                  <p className="text-xs font-semibold text-[#3B0764]/75 mt-1">
                    {item.flavor} · {item.weight}
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-[#3B0764]/10 flex items-center justify-between gap-2">
                  <div>
                    {isSubscription && (
                      <span className="text-[11px] line-through text-[#3B0764]/50 block">
                        {formatIDR(item.price)}
                      </span>
                    )}
                    <span className="text-lg font-black">
                      {formatIDR(finalPrice)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      disabled={qty === 0}
                      onClick={() =>
                        setCart((c) => ({
                          ...c,
                          [item.id]: Math.max(0, (c[item.id] || 0) - 1),
                        }))
                      }
                      className="w-8 h-8 rounded-full bg-white border-2 border-[#3B0764] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-black">
                      {qty}
                    </span>
                    <button
                      onClick={() =>
                        setCart((c) => ({ ...c, [item.id]: (c[item.id] || 0) + 1 }))
                      }
                      className="w-8 h-8 rounded-full bg-[#3B0764] text-[#FEF08A] flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sticky-Feel Checkout Summary Card */}
        <div
          id="checkout-bar"
          className="mt-12 rounded-[32px] p-6 sm:p-8 bg-[#3B0764] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#FEF08A]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isSubscription
                  ? "Paket Auto-Refill Hemat -15% Aktif"
                  : "Pembelian Satuan"}
              </span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Total Keranjang: {formatIDR(cartTotal)}
            </h3>
          </div>
          <a
            href={`https://wa.me/6283177037431?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FEF08A] hover:bg-white text-[#3B0764] text-sm font-black shadow-lg transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Pesan Sekarang via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
