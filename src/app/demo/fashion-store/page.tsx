"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Sparkles,
  Check,
  Phone,
  SlidersHorizontal,
} from "lucide-react";

interface Garment {
  id: string;
  name: string;
  category: "Outerwear" | "Tops" | "Bottoms" | "Knitwear";
  price: number;
  material: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  aspect: string;
  tag?: string;
  bgGradient: string;
  usePhoto?: boolean;
}

const GARMENTS: Garment[] = [
  {
    id: "g1",
    name: "Sand Belgian Linen Blazer",
    category: "Outerwear",
    price: 689000,
    material: "100% Belgian Linen · Relaxed Double-Breasted",
    colors: [
      { name: "Raw Sand", hex: "#D6C5B3" },
      { name: "Espresso", hex: "#3D2B1F" },
      { name: "Ivory", hex: "#F5F0E6" },
    ],
    sizes: ["S", "M", "L", "XL"],
    aspect: "h-80",
    tag: "Editorial Cover",
    bgGradient: "from-[#E8DEC8] to-[#D6C5B3]",
    usePhoto: true,
  },
  {
    id: "g2",
    name: "Ivory Architectural Poplin Shirt",
    category: "Tops",
    price: 349000,
    material: "Organic Cotton Poplin 40s · Crisp Collar",
    colors: [
      { name: "Chalk White", hex: "#F8F6F2" },
      { name: "Slate Blue", hex: "#94A3B8" },
      { name: "Oat", hex: "#E5D9C5" },
    ],
    sizes: ["XS", "S", "M", "L"],
    aspect: "h-64",
    tag: "New Arrival",
    bgGradient: "from-[#F6F3EC] to-[#E6DFD3]",
  },
  {
    id: "g3",
    name: "Espresso Double-Pleat Wide Trouser",
    category: "Bottoms",
    price: 459000,
    material: "Japanese Tencel Twill · Fluid Drape",
    colors: [
      { name: "Espresso", hex: "#3A281E" },
      { name: "Charcoal", hex: "#262626" },
      { name: "Khaki", hex: "#B5A189" },
    ],
    sizes: ["S", "M", "L", "XL"],
    aspect: "h-72",
    bgGradient: "from-[#3D322C] to-[#231C18]",
  },
  {
    id: "g4",
    name: "Terracotta Fine Merino Cardigan",
    category: "Knitwear",
    price: 429000,
    material: "Extra-Fine Merino Blend · Horn Buttons",
    colors: [
      { name: "Terracotta", hex: "#9A3412" },
      { name: "Cream", hex: "#EFE7DA" },
      { name: "Olive", hex: "#4D5D46" },
    ],
    sizes: ["S", "M", "L"],
    aspect: "h-72",
    tag: "Limited Run",
    bgGradient: "from-[#A94B2B] to-[#7C2D12]",
  },
  {
    id: "g5",
    name: "Olive Utility Overshirt Jacket",
    category: "Outerwear",
    price: 529000,
    material: "Heavy Brushed Twill · Concealed Placket",
    colors: [
      { name: "Moss Olive", hex: "#4A5942" },
      { name: "Obsidian", hex: "#1C1917" },
    ],
    sizes: ["M", "L", "XL"],
    aspect: "h-64",
    bgGradient: "from-[#52634A] to-[#34402E]",
  },
  {
    id: "g6",
    name: "Raw Silk Slip Midi Dress",
    category: "Tops",
    price: 589000,
    material: "Mulberry Silk Blend · Bias Cut",
    colors: [
      { name: "Champagne", hex: "#E6D2B5" },
      { name: "Noir", hex: "#171717" },
    ],
    sizes: ["XS", "S", "M", "L"],
    aspect: "h-80",
    tag: "Atelier Exclusive",
    bgGradient: "from-[#EBD9BE] to-[#CEB08A]",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

interface BagItem {
  key: string;
  garment: Garment;
  color: string;
  size: string;
  qty: number;
}

export default function FashionStoreDemoPage() {
  const [category, setCategory] = useState<string>("All");
  const [selectedColor, setSelectedColor] = useState<Record<string, string>>({});
  const [selectedSize, setSelectedSize] = useState<Record<string, string>>({});
  const [bag, setBag] = useState<BagItem[]>([
    {
      key: "g1-Raw Sand-M",
      garment: GARMENTS[0],
      color: "Raw Sand",
      size: "M",
      qty: 1,
    },
  ]);
  const [bagOpen, setBagOpen] = useState(false);

  const visibleGarments =
    category === "All"
      ? GARMENTS
      : GARMENTS.filter((g) => g.category === category);

  const addToBag = (g: Garment) => {
    const color = selectedColor[g.id] || g.colors[0].name;
    const size = selectedSize[g.id] || g.sizes[1] || g.sizes[0];
    const key = `${g.id}-${color}-${size}`;
    setBag((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, garment: g, color, size, qty: 1 }];
    });
    setBagOpen(true);
  };

  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const bagTotal = bag.reduce((s, i) => s + i.garment.price * i.qty, 0);

  const waOrder = `Halo VELORA ATELIER, saya ingin memesan:\n${bag
    .map(
      (i) =>
        `- ${i.qty}× ${i.garment.name} (${i.color}, Size ${i.size}) = ${formatIDR(
          i.garment.price * i.qty
        )}`
    )
    .join("\n")}\nTotal: ${formatIDR(bagTotal)}`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141210] selection:bg-[#9A3412]/20">
      {/* Minimalist Editorial Top Header (Hairline Swiss Fashion Masthead) */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#141210]/12 px-5 sm:px-10 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210]/70 hover:text-[#141210]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Divergix HQ</span>
          </Link>

          <span className="text-xl sm:text-2xl font-light tracking-[0.34em] uppercase text-[#141210]">
            VELORA
          </span>

          <button
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-bold text-[#141210] hover:text-[#9A3412] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag ({bagCount})</span>
          </button>
        </div>
      </header>

      {/* EDITORIAL SPLIT HERO (Normal Smooth Scroll — Magazine Lookbook Layout!) */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-10 pt-10 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-[#141210]/12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9A3412] font-semibold">
            Autumn / Capsule Collection · Issue 04
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-[-0.03em] leading-[0.98] text-[#141210]">
            Quiet Tailoring
            <span className="block italic font-serif text-[#9A3412] mt-1">
              for Modern Days.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#575049] leading-relaxed max-w-md">
            Siluet presisi berbahan linen Belgia &amp; katun organik. Pilih
            warna, ukuran, dan pesan langsung dari galeri editorial kami dengan
            garansi tukar ukuran 48 jam.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#gallery"
              className="px-8 py-3.5 bg-[#141210] hover:bg-[#9A3412] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Explore Lookbook (6)
            </a>
            <button
              onClick={() => setBagOpen(true)}
              className="px-6 py-3.5 border border-[#141210] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#141210] hover:text-white transition-colors cursor-pointer"
            >
              Open Shopping Bag
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 relative"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#141210]/15 bg-[#EFE7DA]">
            <img
              src="/images/demo-fashion.jpg"
              alt="Velora Atelier Capsule Wardrobe"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-[#FAF7F2]/92 backdrop-blur-sm px-4 py-2.5 border border-[#141210]/15">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A3412] font-bold">
                Featured Piece
              </p>
              <p className="text-xs font-semibold text-[#141210]">
                Sand Belgian Linen Blazer · Rp 689.000
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* EDITORIAL MARQUEE RIBBON */}
      <div className="border-b border-[#141210]/12 bg-[#141210] text-[#FAF7F2] py-3 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.26em] font-medium"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span>100% BELGIAN LINEN</span>
              <span className="text-[#C89B6E]">✦</span>
              <span>FREE 48H SIZE EXCHANGE</span>
              <span className="text-[#C89B6E]">✦</span>
              <span>SAME-DAY BANDUNG &amp; JAKARTA</span>
              <span className="text-[#C89B6E]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* MASONRY PRODUCT GALLERY WITH COLOR SWATCH & SIZE PICKER */}
      <section id="gallery" className="max-w-[1400px] mx-auto px-5 sm:px-10 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A3412] font-semibold">
              Curated Wardrobe Gallery
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight mt-1">
              Shop The Collection
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#575049] mr-1" />
            {["All", "Outerwear", "Tops", "Bottoms", "Knitwear"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#141210] text-white border-[#141210]"
                    : "bg-transparent text-[#141210] border-[#141210]/20 hover:border-[#141210]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 6-Item Editorial Product Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleGarments.map((g, idx) => {
            const activeColor = selectedColor[g.id] || g.colors[0].name;
            const activeColorHex =
              g.colors.find((c) => c.name === activeColor)?.hex || g.colors[0].hex;
            const activeSize = selectedSize[g.id] || g.sizes[1] || g.sizes[0];

            return (
              <motion.article
                key={g.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="group flex flex-col justify-between bg-white border border-[#141210]/12"
              >
                {/* Visual Product Swatch Frame */}
                <div
                  className={`relative ${g.aspect} w-full overflow-hidden bg-gradient-to-br ${g.bgGradient} flex items-center justify-center`}
                >
                  {g.usePhoto ? (
                    <img
                      src="/images/demo-fashion.jpg"
                      alt={g.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="text-center p-6 space-y-3">
                      {/* Minimalist hanger + garment silhouette tinted by chosen color swatch */}
                      <div
                        className="w-28 h-36 mx-auto border border-black/15 shadow-lg transition-colors duration-300 flex flex-col items-center justify-between p-3"
                        style={{ backgroundColor: activeColorHex }}
                      >
                        <span className="w-10 h-1 bg-black/20 rounded-full" />
                        <span className="text-[9px] uppercase tracking-[0.24em] bg-white/85 text-[#141210] px-2 py-0.5 font-bold">
                          VELORA
                        </span>
                      </div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#141210]/70 bg-white/80 px-2.5 py-0.5 inline-block">
                        Swatch: {activeColor}
                      </p>
                    </div>
                  )}

                  {g.tag && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FAF7F2] text-[#141210] text-[10px] uppercase tracking-[0.18em] font-bold border border-[#141210]/15">
                      {g.tag}
                    </span>
                  )}
                </div>

                {/* Product Details + Interactive Swatches & Sizes */}
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A3412] font-semibold">
                        {g.category}
                      </p>
                      <h3 className="text-lg font-medium text-[#141210] mt-0.5">
                        {g.name}
                      </h3>
                      <p className="text-xs text-[#6B6259] mt-0.5">{g.material}</p>
                    </div>
                    <p className="text-sm font-bold text-[#141210] whitespace-nowrap">
                      {formatIDR(g.price)}
                    </p>
                  </div>

                  {/* Color Swatches */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#141210]/10">
                    <div className="flex items-center gap-2">
                      {g.colors.map((c) => (
                        <button
                          key={c.name}
                          title={c.name}
                          onClick={() =>
                            setSelectedColor((prev) => ({
                              ...prev,
                              [g.id]: c.name,
                            }))
                          }
                          className={`w-5 h-5 rounded-full border cursor-pointer flex items-center justify-center ${
                            activeColor === c.name
                              ? "ring-2 ring-offset-2 ring-[#141210]"
                              : "border-black/25"
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>

                    {/* Size Picker */}
                    <div className="flex items-center gap-1">
                      {g.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() =>
                            setSelectedSize((prev) => ({ ...prev, [g.id]: sz }))
                          }
                          className={`w-7 h-7 text-[11px] font-semibold border cursor-pointer transition-colors ${
                            activeSize === sz
                              ? "bg-[#141210] text-white border-[#141210]"
                              : "border-[#141210]/20 text-[#141210] hover:border-[#141210]"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => addToBag(g)}
                    className="w-full py-3 bg-[#141210] hover:bg-[#9A3412] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
                  >
                    Add to Bag · {activeSize}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* MINIMALIST FOOTER */}
      <footer className="border-t border-[#141210]/12 py-10 px-5 sm:px-10 text-xs text-[#6B6259]">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="tracking-[0.26em] uppercase font-bold text-[#141210]">
            VELORA ATELIER · BANDUNG &amp; JAKARTA
          </span>
          <Link href="/#work" className="underline text-[#141210] font-semibold">
            ← Kembali ke DivergixStudio HQ
          </Link>
        </div>
      </footer>

      {/* SLIDE-OVER LUXURY SHOPPING BAG DRAWER */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#FAF7F2] border-l border-[#141210]/15 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#141210]/15">
                  <span className="text-xs uppercase tracking-[0.24em] font-bold">
                    Shopping Bag ({bagCount})
                  </span>
                  <button
                    onClick={() => setBagOpen(false)}
                    className="p-1.5 hover:bg-black/5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-4 max-h-[60vh] overflow-y-auto">
                  {bag.length === 0 ? (
                    <p className="text-sm text-[#6B6259] text-center py-10">
                      Keranjang masih kosong. Pilih busana dari lookbook.
                    </p>
                  ) : (
                    bag.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-3 pb-4 border-b border-[#141210]/10"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {item.garment.name}
                          </p>
                          <p className="text-xs text-[#6B6259]">
                            {item.color} · Size {item.size}
                          </p>
                          <p className="text-xs font-bold mt-1">
                            {formatIDR(item.garment.price * item.qty)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setBag((prev) =>
                                prev
                                  .map((b) =>
                                    b.key === item.key
                                      ? { ...b, qty: b.qty - 1 }
                                      : b
                                  )
                                  .filter((b) => b.qty > 0)
                              )
                            }
                            className="w-7 h-7 border border-[#141210]/20 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() =>
                              setBag((prev) =>
                                prev.map((b) =>
                                  b.key === item.key
                                    ? { ...b, qty: b.qty + 1 }
                                    : b
                                )
                              )
                            }
                            className="w-7 h-7 bg-[#141210] text-white flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#141210]/15 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.18em] text-xs text-[#6B6259]">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold">
                    {formatIDR(bagTotal)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#9A3412]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Free Same-Day Courier &amp; 48h Size Exchange</span>
                </div>
                <a
                  href={`https://wa.me/6283177037431?text=${encodeURIComponent(
                    waOrder
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#141210] hover:bg-[#9A3412] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Checkout via WhatsApp Concierge</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
