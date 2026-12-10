"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, Plus, Minus, ArrowUpRight } from "lucide-react";

interface Garment {
  id: string;
  code: string;
  name: string;
  category: "Outerwear" | "Tailoring" | "Knitwear" | "Dresses";
  price: number;
  material: string;
  image: string;
  sizes: string[];
  colorName: string;
}

const ACCORDION_SLICES = [
  {
    title: "Linen Drape",
    note: "Raw Belgian weave",
    image: "/images/demo-fashion.jpg",
  },
  {
    title: "Silk Bias",
    note: "Evening fluidity",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Atelier Coat",
    note: "Structured shoulder",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Monochrome",
    note: "Quiet minimalism",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Fine Knit",
    note: "Merino texture",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
];

const GARMENTS: Garment[] = [
  {
    id: "g1",
    code: "VL—01",
    name: "Sand Belgian Linen Blazer",
    category: "Outerwear",
    price: 689000,
    material: "100% Belgian Linen · Unlined",
    colorName: "Raw Sand",
    sizes: ["S", "M", "L", "XL"],
    image: "/images/demo-fashion.jpg",
  },
  {
    id: "g2",
    code: "VL—02",
    name: "Atelier Double-Breasted Trench",
    category: "Outerwear",
    price: 949000,
    material: "Water-Repellent Cotton Gabardine",
    colorName: "Warm Taupe",
    sizes: ["S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g3",
    code: "VL—03",
    name: "Ivory Relaxed Silk Poplin Shirt",
    category: "Tailoring",
    price: 389000,
    material: "Mulberry Silk & Organic Cotton",
    colorName: "Chalk Ivory",
    sizes: ["XS", "S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g4",
    code: "VL—04",
    name: "Oxblood Ribbed Merino Knit",
    category: "Knitwear",
    price: 459000,
    material: "Extra-Fine Merino Wool",
    colorName: "Deep Burgundy",
    sizes: ["S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g5",
    code: "VL—05",
    name: "Noir Pleated Column Trouser",
    category: "Tailoring",
    price: 495000,
    material: "Japanese Tencel Twill",
    colorName: "Obsidian Ink",
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g6",
    code: "VL—06",
    name: "Sillane Bias-Cut Slip Dress",
    category: "Dresses",
    price: 629000,
    material: "Matte Satin Crepe · French Seams",
    colorName: "Blush Champagne",
    sizes: ["XS", "S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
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
  size: string;
  qty: number;
}

export default function FashionStoreDemoPage() {
  const [hoveredSlice, setHoveredSlice] = useState(2);
  const [activeCat, setActiveCat] = useState<string>("All");
  const [sizeChoice, setSizeChoice] = useState<Record<string, string>>({});
  const [bag, setBag] = useState<BagItem[]>([
    { key: "g1-M", garment: GARMENTS[0], size: "M", qty: 1 },
  ]);
  const [bagOpen, setBagOpen] = useState(false);

  const visible =
    activeCat === "All"
      ? GARMENTS
      : GARMENTS.filter((g) => g.category === activeCat);

  const addToBag = (g: Garment) => {
    const size = sizeChoice[g.id] || g.sizes[1] || g.sizes[0];
    const key = `${g.id}-${size}`;
    setBag((prev) => {
      const hit = prev.find((i) => i.key === key);
      if (hit) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, garment: g, size, qty: 1 }];
    });
    setBagOpen(true);
  };

  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const bagTotal = bag.reduce((s, i) => s + i.garment.price * i.qty, 0);

  const waOrder = `Halo VELORA Atelier, saya ingin memesan:\n${bag
    .map(
      (i) =>
        `- ${i.qty}× ${i.garment.name} (Size ${i.size}) · ${formatIDR(
          i.garment.price * i.qty
        )}`
    )
    .join("\n")}\nTotal: ${formatIDR(bagTotal)}`;

  return (
    <div className="min-h-screen bg-[#EFE5E1] text-[#2C0B10] selection:bg-[#2C0B10] selection:text-[#EFE5E1]">
      {/* Perfume Studio Style Ultra-Restrained Top Bar */}
      <header className="sticky top-0 z-40 px-6 sm:px-12 py-5 bg-[#EFE5E1]/90 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#2C0B10]/65 hover:text-[#2C0B10] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Divergix</span>
          </Link>

          <span className="text-[11px] uppercase tracking-[0.34em] font-medium text-[#2C0B10]">
            Velora Atelier · Issue 04
          </span>

          <div className="flex items-center gap-2">
            <a
              href="#lookbook"
              className="hidden sm:inline-block px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#2C0B10] hover:opacity-70"
            >
              Index
            </a>
            <button
              onClick={() => setBagOpen(true)}
              className="px-5 py-2 bg-[#2C0B10] text-[#EFE5E1] text-[11px] uppercase tracking-[0.2em] hover:bg-[#46151D] transition-colors cursor-pointer"
            >
              Bag ({bagCount})
            </button>
          </div>
        </div>
      </header>

      {/* PERFUME STUDIO INSPIRED MULTI-STRIP ACCORDION PHOTO COLLAGE HERO */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 pt-2 pb-16">
        {/* Interactive 5-Slice Editorial Photography Accordion */}
        <div className="flex gap-2 sm:gap-3 h-[44vh] sm:h-[54vh] min-h-[340px] w-full">
          {ACCORDION_SLICES.map((slice, idx) => {
            const expanded = hoveredSlice === idx;
            return (
              <motion.div
                key={slice.title}
                onMouseEnter={() => setHoveredSlice(idx)}
                onClick={() => setHoveredSlice(idx)}
                animate={{ flex: expanded ? 3.2 : 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full overflow-hidden cursor-pointer bg-[#2C0B10]"
              >
                <img
                  src={slice.image}
                  alt={slice.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{
                    transform: expanded ? "scale(1.03)" : "scale(1.12)",
                    filter: expanded ? "brightness(0.95)" : "brightness(0.72)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C0B10]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#EFE5E1] overflow-hidden">
                  <p className="text-[10px] uppercase tracking-[0.24em] opacity-80 whitespace-nowrap">
                    {expanded ? `0${idx + 1} · ${slice.note}` : `0${idx + 1}`}
                  </p>
                  {expanded && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xl sm:text-2xl mt-0.5 whitespace-nowrap"
                      style={{ fontFamily: "var(--font-serif-editorial), serif" }}
                    >
                      {slice.title}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quiet Blush-Ivory Editorial Typography Fold (Zero SaaS Clutter!) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h1
              className="text-4xl sm:text-6xl lg:text-[66px] font-normal leading-[1.03] tracking-[-0.02em] text-[#2C0B10]"
              style={{ fontFamily: "var(--font-serif-editorial), serif" }}
            >
              Compose a signature wardrobe{" "}
              <span className="italic">that endures.</span>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-5">
            <p className="text-xs sm:text-sm leading-relaxed text-[#2C0B10]/70 max-w-sm lg:ml-auto">
              Cut in small numbered runs from Belgian linen, mulberry silk, and
              fine merino wool. Tailored for unhurried presence.
            </p>
            <a
              href="#lookbook"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#2C0B10] border-b border-[#2C0B10] pb-1 hover:opacity-65 transition-opacity"
            >
              <span>Browse 06 Pieces</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Whisper-quiet Spaced Collection Wordmark Strip */}
        <div className="mt-12 pt-6 border-t border-[#2C0B10]/12 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.35em] text-[#2C0B10]/50">
          <span>AUBERON LINEN</span>
          <span className="italic lowercase tracking-[0.2em] text-sm" style={{ fontFamily: "var(--font-serif-editorial), serif" }}>
            sillane silk
          </span>
          <span>MIREL KNIT</span>
          <span>ODE NINE</span>
        </div>
      </section>

      {/* OUTFIT LOOKBOOK PRODUCT GALLERY (6 REAL PHOTOGRAPHED PIECES) */}
      <section
        id="lookbook"
        className="bg-white text-[#2C0B10] py-20 px-6 sm:px-12 border-t border-[#2C0B10]/10"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#2C0B10]/55">
                Autumn Capsule · Ready to Wear
              </p>
              <h2
                className="text-3xl sm:text-5xl font-normal mt-2"
                style={{ fontFamily: "var(--font-serif-editorial), serif" }}
              >
                The Collection
              </h2>
            </div>

            <div className="flex flex-wrap gap-5 text-xs uppercase tracking-[0.2em]">
              {["All", "Outerwear", "Tailoring", "Knitwear", "Dresses"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`pb-1 transition-all cursor-pointer ${
                      activeCat === cat
                        ? "text-[#2C0B10] border-b border-[#2C0B10] font-semibold"
                        : "text-[#2C0B10]/45 hover:text-[#2C0B10]"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {visible.map((g) => {
              const activeSize = sizeChoice[g.id] || g.sizes[1] || g.sizes[0];
              return (
                <article key={g.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE5E1]">
                    <img
                      src={g.image}
                      alt={g.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 text-[10px] font-mono tracking-[0.2em] text-white bg-[#2C0B10]/75 backdrop-blur-sm px-2.5 py-1">
                      {g.code}
                    </span>

                    {/* Hover Quiet Quick-Add Bar */}
                    <div className="absolute inset-x-4 bottom-4 bg-[#EFE5E1]/95 backdrop-blur-md p-3 flex items-center justify-between gap-2 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-1">
                        {g.sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() =>
                              setSizeChoice((p) => ({ ...p, [g.id]: sz }))
                            }
                            className={`w-7 h-7 text-[10px] font-semibold cursor-pointer ${
                              activeSize === sz
                                ? "bg-[#2C0B10] text-[#EFE5E1]"
                                : "text-[#2C0B10] hover:bg-[#2C0B10]/10"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => addToBag(g)}
                        className="px-3.5 py-1.5 bg-[#2C0B10] text-[#EFE5E1] text-[10px] uppercase tracking-[0.18em] cursor-pointer hover:bg-[#4A141E]"
                      >
                        Add · {activeSize}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className="text-lg font-normal text-[#2C0B10]"
                        style={{ fontFamily: "var(--font-serif-editorial), serif" }}
                      >
                        {g.name}
                      </h3>
                      <p className="text-[11px] text-[#2C0B10]/55 mt-0.5">
                        {g.colorName} — {g.material}
                      </p>
                    </div>
                    <p className="text-xs font-mono font-medium text-[#2C0B10] whitespace-nowrap pt-1">
                      {formatIDR(g.price)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#2C0B10] text-[#EFE5E1] py-12 px-6 sm:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em]">
          <span>Velora Atelier · Bandung &amp; Jakarta</span>
          <Link href="/#work" className="underline underline-offset-4 hover:opacity-75">
            Return to DivergixStudio HQ
          </Link>
        </div>
      </footer>

      {/* Stark Oxblood & Ivory Slide-Over Bag */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            className="fixed inset-0 z-50 bg-[#2C0B10]/45 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#EFE5E1] text-[#2C0B10] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#2C0B10]/15">
                  <span className="text-[11px] uppercase tracking-[0.26em]">
                    Your Selection ({bagCount})
                  </span>
                  <button onClick={() => setBagOpen(false)} className="cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-6 space-y-5 max-h-[62vh] overflow-y-auto">
                  {bag.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-4 pb-5 border-b border-[#2C0B10]/10"
                    >
                      <img
                        src={item.garment.image}
                        alt={item.garment.name}
                        className="w-16 h-20 object-cover bg-white shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p
                            className="text-sm"
                            style={{ fontFamily: "var(--font-serif-editorial), serif" }}
                          >
                            {item.garment.name}
                          </p>
                          <p className="text-[11px] text-[#2C0B10]/60">
                            Size {item.size} · {formatIDR(item.garment.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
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
                            className="p-1 border border-[#2C0B10]/25 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono">{item.qty}</span>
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
                            className="p-1 bg-[#2C0B10] text-[#EFE5E1] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#2C0B10]/15 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.22em] opacity-65">
                    Subtotal
                  </span>
                  <span className="text-lg font-mono">{formatIDR(bagTotal)}</span>
                </div>
                <a
                  href={`https://wa.me/6283177037431?text=${encodeURIComponent(waOrder)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 bg-[#2C0B10] text-[#EFE5E1] text-[11px] uppercase tracking-[0.24em] hover:bg-[#4A141E] transition-colors"
                >
                  Reserve via WhatsApp Atelier
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
