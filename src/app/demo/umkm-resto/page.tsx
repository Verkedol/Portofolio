"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  QrCode,
  CreditCard,
  Bell,
  ChefHat,
  Truck,
  Package,
  Plus,
  Minus,
  CheckCircle2,
  AlertTriangle,
  Receipt,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  category: "Makanan" | "Minuman" | "Snack";
  price: number;
  stock: number;
  minStock: number;
  tag: string;
  image?: string;
}

type OrderStatus =
  | "MENUNGGU_KASIR"
  | "DIPROSES_KITCHEN"
  | "SIAP_ANTAR"
  | "SELESAI_DIANTAR";

interface OrderItem {
  menuId: string;
  name: string;
  price: number;
  qty: number;
}

interface Order {
  id: string;
  table: string;
  customerNote: string;
  paymentMethod: "QRIS" | "Tunai Kasir" | "E-Wallet";
  paid: boolean;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
}

const INITIAL_MENU: MenuItem[] = [
  {
    id: "m1",
    name: "Nasi Goreng Rempah Signature",
    category: "Makanan",
    price: 32000,
    stock: 18,
    minStock: 5,
    tag: "Best Seller",
    image: "/images/resto-dish-nasgor.jpg",
  },
  {
    id: "m5",
    name: "Matcha Oat Latte Iced",
    category: "Minuman",
    price: 26000,
    stock: 15,
    minStock: 5,
    tag: "Hero Drink",
    image: "/images/resto-drink-matcha.jpg",
  },
  {
    id: "m2",
    name: "Ayam Bakar Madu Sambal Matah",
    category: "Makanan",
    price: 38000,
    stock: 12,
    minStock: 5,
    tag: "Chef Pick",
  },
  {
    id: "m3",
    name: "Mie Tek-Tek Wok Smoky",
    category: "Makanan",
    price: 28000,
    stock: 4,
    minStock: 5,
    tag: "Low Stock",
  },
  {
    id: "m4",
    name: "Kopi Susu Gula Aren HQ",
    category: "Minuman",
    price: 22000,
    stock: 25,
    minStock: 6,
    tag: "Favorit",
  },
  {
    id: "m6",
    name: "Platter Pisang & Singkong Keju",
    category: "Snack",
    price: 24000,
    stock: 9,
    minStock: 4,
    tag: "Sharing",
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-104",
    table: "Meja 03",
    customerNote: "Pedas sedang, es sedikit",
    paymentMethod: "QRIS",
    paid: true,
    status: "DIPROSES_KITCHEN",
    items: [
      { menuId: "m1", name: "Nasi Goreng Rempah Signature", price: 32000, qty: 2 },
      { menuId: "m5", name: "Matcha Oat Latte Iced", price: 26000, qty: 2 },
    ],
    total: 116000,
    createdAt: "14:42",
  },
];

function formatIDR(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

const STATUS_META: Record<OrderStatus, { label: string; badge: string }> = {
  MENUNGGU_KASIR: {
    label: "Notif Masuk Kasir",
    badge: "bg-[#F6E47A] text-[#522B18] border-[#522B18]/20",
  },
  DIPROSES_KITCHEN: {
    label: "Dimasak di Kitchen",
    badge: "bg-[#FDD9C2] text-[#522B18] border-[#522B18]/20",
  },
  SIAP_ANTAR: {
    label: "Siap Diantar ke Meja",
    badge: "bg-[#EE535C]/15 text-[#9B1C24] border-[#EE535C]/30",
  },
  SELESAI_DIANTAR: {
    label: "Pesanan Diantar ✓",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
};

export default function UmkmRestoDemoPage() {
  const heroScrollRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroScrollRef,
    offset: ["start start", "end start"],
  });

  // Exact Juno scroll-driven choreography: peach -> warm cream + tilted bottle straightens + ring/copy clears
  const heroBg = useTransform(scrollYProgress, [0, 0.72], ["#FDD9C2", "#FFFDF9"]);
  const drinkRotate = useTransform(scrollYProgress, [0, 0.72], [-7, 0]);
  const drinkScale = useTransform(scrollYProgress, [0, 0.72], [1, 1.12]);
  const drinkX = useTransform(scrollYProgress, [0, 0.72], ["0%", "42%"]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const rightCopyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const rightCopyX = useTransform(scrollYProgress, [0, 0.45], [0, 60]);

  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPreloaderDone(true), 1150);
    return () => clearTimeout(t);
  }, []);

  const [activeTab, setActiveTab] = useState<
    "pelanggan" | "kasir" | "kitchen" | "admin"
  >("pelanggan");

  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  const [table, setTable] = useState("Meja 01");
  const [cart, setCart] = useState<Record<string, number>>({ m1: 1, m5: 1 });
  const [paymentMethod, setPaymentMethod] = useState<
    "QRIS" | "Tunai Kasir" | "E-Wallet"
  >("QRIS");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const [newMenuName, setNewMenuName] = useState("");
  const [newMenuPrice, setNewMenuPrice] = useState("25000");

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const cartItems: OrderItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = menu.find((m) => m.id === id)!;
      return { menuId: id, name: item.name, price: item.price, qty };
    });

  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    setMenu((prev) =>
      prev.map((m) => {
        const ordered = cart[m.id] || 0;
        return ordered > 0
          ? { ...m, stock: Math.max(0, m.stock - ordered) }
          : m;
      })
    );

    const now = new Date();
    const timeStr = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newOrder: Order = {
      id: `ORD-${105 + orders.length}`,
      table,
      customerNote: note.trim() || "Tanpa catatan khusus",
      paymentMethod,
      paid: paymentMethod !== "Tunai Kasir",
      status: "MENUNGGU_KASIR",
      items: cartItems,
      total: cartTotal,
      createdAt: timeStr,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart({});
    setNote("");
    triggerToast(
      `Pesanan ${newOrder.id} (${table}) terkirim ke Kasir & stok otomatis berkurang!`
    );
  };

  const updateOrderStatus = (
    id: string,
    nextStatus: OrderStatus,
    markPaid = false
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: nextStatus, paid: markPaid ? true : o.paid }
          : o
      )
    );
    triggerToast(`Order ${id}: ${STATUS_META[nextStatus].label}`);
  };

  const handleRestock = (menuId: string, delta: number) => {
    setMenu((prev) =>
      prev.map((m) =>
        m.id === menuId ? { ...m, stock: Math.max(0, m.stock + delta) } : m
      )
    );
  };

  const handleAddMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) return;
    const price = parseInt(newMenuPrice, 10) || 25000;
    setMenu((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: newMenuName.trim(),
        category: "Makanan",
        price,
        stock: 15,
        minStock: 5,
        tag: "Baru",
      },
    ]);
    setNewMenuName("");
    triggerToast(`Menu "${newMenuName.trim()}" ditambahkan ke katalog meja!`);
  };

  const pendingCashierCount = orders.filter(
    (o) => o.status === "MENUNGGU_KASIR"
  ).length;
  const kitchenActiveCount = orders.filter(
    (o) => o.status === "DIPROSES_KITCHEN" || o.status === "SIAP_ANTAR"
  ).length;
  const lowStockCount = menu.filter((m) => m.stock <= m.minStock).length;
  const totalRevenue = orders
    .filter((o) => o.paid)
    .reduce((sum, o) => sum + o.total, 0);

  const jumpToStation = (station: typeof activeTab) => {
    setActiveTab(station);
    const el = document.getElementById("pos-workspace");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#522B18] selection:bg-[#FDD9C2]">
      {/* Exact Juno Kinetic Pill-to-Wordmark Preloader */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-[100] bg-[#FDD9C2] flex flex-col items-center justify-center gap-4"
          >
            <div className="flex items-center gap-3">
              {[0, 1, 2].map((idx) => (
                <motion.span
                  key={idx}
                  initial={{ height: 68, width: 22, borderRadius: 999 }}
                  animate={{
                    height: [68, 28, 12],
                    width: [22, 46, 12],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-[#522B18] block"
                />
              ))}
            </div>
            <motion.span
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="text-[72px] sm:text-[96px] font-black tracking-[-0.06em] leading-none text-[#522B18]"
            >
              rasa.
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 right-5 z-50 max-w-md px-5 py-3.5 rounded-full bg-[#522B18] text-[#FFFDF9] shadow-[0_14px_40px_rgba(82,43,24,0.35)] flex items-center gap-2.5 text-xs sm:text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 text-[#F6E47A] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: PROTEIN ICED TEA (JUNO STYLE) 165VH STICKY SCROLL-DRIVEN HERO */}
      <motion.section
        ref={heroScrollRef}
        style={{ backgroundColor: heroBg }}
        className="relative h-[165vh] w-full text-[#522B18]"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between px-5 sm:px-10 pt-6 pb-8 overflow-hidden">
          {/* Top Row: Back to HQ + Giant Chunky Lowercase Bubble Wordmark */}
          <div className="max-w-[1360px] w-full mx-auto flex items-center justify-between">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#522B18]/10 hover:bg-[#522B18]/15 text-xs font-semibold text-[#522B18] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>

            <span className="text-[42px] sm:text-[56px] font-black tracking-[-0.06em] leading-none text-[#522B18] select-none">
              rasa.
            </span>

            <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#522B18]/80">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Scroll to Morph</span>
            </div>
          </div>

          {/* Center Hero Split with Scroll-Driven Product Straighten & Morph */}
          <div className="max-w-[1240px] w-full mx-auto my-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative flex items-center justify-center py-4">
              {/* Handwritten annotation top-left */}
              <motion.div
                style={{ opacity: ringOpacity }}
                className="hidden sm:block absolute -top-2 left-2 sm:left-6 z-20"
              >
                <p
                  className="text-2xl leading-tight text-[#522B18] -rotate-6"
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                >
                  Scan QR.
                  <br />
                  Langsung masak.
                </p>
                <svg
                  width="56"
                  height="34"
                  viewBox="0 0 56 34"
                  fill="none"
                  className="ml-6 mt-1 text-[#522B18]"
                >
                  <path
                    d="M4 4 C 14 22, 30 28, 48 24 M 41 18 L 50 24 L 42 30"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>

              {/* White Ring (fades smoothly on scroll while focal drink straightens!) */}
              <div className="relative w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
                <motion.div
                  style={{ opacity: ringOpacity }}
                  className="absolute inset-0 rounded-full border-[14px] sm:border-[18px] border-white shadow-[0_24px_60px_rgba(82,43,24,0.12)] pointer-events-none"
                />

                {/* Tilted Hero Signature Beverage Card -> straightens & centers on scroll */}
                <motion.div
                  style={{
                    rotate: drinkRotate,
                    scale: drinkScale,
                    x: drinkX,
                  }}
                  className="relative z-10 w-[205px] h-[265px] sm:w-[245px] sm:h-[320px] rounded-[32px] overflow-hidden border-[6px] border-white shadow-[0_28px_60px_rgba(82,43,24,0.25)] bg-[#FFFDF9]"
                >
                  <img
                    src="/images/resto-drink-matcha.jpg"
                    alt="Signature UMKM Resto Iced Matcha Oat Latte"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 inset-x-3 px-3 py-2 rounded-2xl bg-[#FFFDF9]/92 backdrop-blur-md text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#522B18]/70">
                      rasa · QR Table #01
                    </p>
                    <p className="text-xs font-extrabold text-[#522B18]">
                      Matcha Oat Latte · Rp 26k
                    </p>
                  </div>
                </motion.div>

                {/* 3 Crisp White Circular Stat Badges */}
                <motion.div
                  style={{ opacity: ringOpacity }}
                  className="absolute -left-5 sm:-left-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20"
                >
                  {[
                    { big: "QR", sub: "Order Meja" },
                    { big: "0s", sub: "Notif Kasir" },
                    { big: "Auto", sub: "Potong Stok" },
                  ].map((badge) => (
                    <div
                      key={badge.sub}
                      className="w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full bg-white shadow-[0_10px_28px_rgba(82,43,24,0.14)] flex flex-col items-center justify-center text-center p-1"
                    >
                      <span className="text-sm sm:text-base font-black text-[#522B18] leading-none">
                        {badge.big}
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-[#522B18]/75 leading-tight mt-0.5">
                        {badge.sub}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Right Column: Condensed Stacked Headline -> glides out cleanly on scroll */}
            <motion.div
              style={{ opacity: rightCopyOpacity, x: rightCopyX }}
              className="lg:col-span-6 space-y-5"
            >
              <h1
                className="text-[64px] sm:text-[86px] lg:text-[98px] font-extrabold uppercase leading-[0.88] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-condensed), sans-serif" }}
              >
                <span className="block text-white drop-shadow-[0_4px_16px_rgba(82,43,24,0.08)]">
                  ORDER
                </span>
                <span className="block text-[#522B18]">MEETS</span>
                <span className="block text-[#522B18]">KITCHEN</span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#522B18]/85 max-w-md font-medium">
                Web App UMKM Resto &amp; Café lengkap: pelanggan pesan langsung
                dari QR meja, bayar QRIS, notifikasi langsung masuk ke Kasir &amp;
                Kitchen, lalu stok bahan terpotong otomatis di Admin.
              </p>

              <svg
                width="190"
                height="14"
                viewBox="0 0 190 14"
                fill="none"
                className="text-white"
              >
                <path
                  d="M2 8 Q 22 2, 42 8 T 82 8 T 122 8 T 162 8 T 188 7"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => jumpToStation("pelanggan")}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#522B18] hover:bg-[#3d1f11] text-[#FFFDF9] text-sm font-bold transition-all shadow-[0_12px_30px_rgba(82,43,24,0.28)] cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Coba Order dari Meja</span>
                </button>
                <button
                  onClick={() => jumpToStation("kasir")}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#522B18] text-sm font-bold transition-all cursor-pointer"
                >
                  <span>Buka Kasir &amp; Kitchen</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Floating Nav Bar */}
          <div className="max-w-[1360px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="hidden md:flex items-center gap-2">
              {["QR", "POS", "KDS"].map((code) => (
                <span
                  key={code}
                  className="w-9 h-9 rounded-full bg-[#522B18] text-[#FDD9C2] text-[10px] font-extrabold flex items-center justify-center"
                >
                  {code}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "pelanggan", label: "1. QR Meja" },
                  { id: "kasir", label: `2. Kasir (${pendingCashierCount})` },
                  { id: "kitchen", label: `3. Kitchen (${kitchenActiveCount})` },
                  { id: "admin", label: "4. Admin Stok" },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => jumpToStation(btn.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTab === btn.id
                      ? "bg-[#522B18] text-white"
                      : "bg-white/55 hover:bg-white/85 text-[#522B18]"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => jumpToStation("pelanggan")}
              className="inline-flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-[#FFFDF9] hover:bg-white text-[#522B18] text-xs font-extrabold shadow-sm transition-all cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-[#522B18] text-white flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span>Mulai Simulasi</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* SECTION 2: WARM CREAM (#FFFDF9) FLAVOR/DISH SHOWCASE + LIVE 4-STATION UMKM POS */}
      <section className="py-20 px-5 sm:px-10 bg-[#FFFDF9]">
        <div className="max-w-[1280px] mx-auto">
          {/* Juno Section 2 Headline Style */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#522B18]">
              Rasa lokal,
              <br />
              operasional otomatis.
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-[#E89B72]">
              Menu favoritmu — langsung ke dapur &amp; kasir!
            </p>
          </div>

          {/* Signature Trio Strip with Handwritten Annotations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-[28px] p-5 bg-[#FFF6EE] border border-[#522B18]/10 text-center space-y-3">
              <div className="h-52 rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/resto-dish-nasgor.jpg"
                  alt="Nasi Goreng Rempah Signature"
                  className="w-full h-full object-cover"
                />
              </div>
              <p
                className="text-2xl text-[#522B18]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                Nasi Goreng Rempah
              </p>
              <p className="text-xs text-[#522B18]/70 font-medium">
                Rp 32.000 · Best Seller Dapur
              </p>
            </div>

            <div className="rounded-[28px] p-5 bg-[#FDD9C2]/45 border-2 border-[#522B18]/15 text-center space-y-3 md:-translate-y-3 shadow-[0_18px_45px_rgba(82,43,24,0.08)]">
              <div className="h-52 rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/resto-drink-matcha.jpg"
                  alt="Matcha Oat Latte Iced"
                  className="w-full h-full object-cover"
                />
              </div>
              <p
                className="text-2xl text-[#522B18]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                Matcha Oat Latte
              </p>
              <p className="text-xs text-[#522B18]/75 font-semibold">
                Rp 26.000 · Signature Iced Beverage
              </p>
            </div>

            <div className="rounded-[28px] p-5 bg-[#FFF6EE] border border-[#522B18]/10 text-center flex flex-col justify-between space-y-3">
              <div className="h-52 rounded-2xl bg-[#F6E47A]/45 border border-[#522B18]/10 flex flex-col items-center justify-center p-5 space-y-2">
                <QrCode className="w-12 h-12 text-[#522B18]" />
                <p className="text-sm font-extrabold text-[#522B18]">
                  4 Station Terhubung Live
                </p>
                <p className="text-xs text-[#522B18]/75">
                  QR Meja → Kasir POS → Kitchen KDS → Admin Stok
                </p>
              </div>
              <p
                className="text-2xl text-[#522B18]"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                Omzet Real-Time: {formatIDR(totalRevenue)}
              </p>
              <p className="text-xs text-[#522B18]/70 font-medium">
                Stok otomatis berkurang setiap pesanan dibayar
              </p>
            </div>
          </div>

          {/* LIVE INTERACTIVE 4-STATION POS WORKSPACE */}
          <div
            id="pos-workspace"
            className="rounded-[34px] p-6 sm:p-9 bg-[#FFF6EE] border-2 border-[#522B18]/12 shadow-[0_24px_70px_rgba(82,43,24,0.08)] space-y-7"
          >
            {/* Workspace Role Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#522B18]/12">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E08E62]">
                  Interactive UMKM Resto OS
                </p>
                <h3 className="text-2xl font-extrabold text-[#522B18]">
                  Uji Alur Meja → Kasir → Kitchen → Stok Admin
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "pelanggan", label: "1. QR Meja", icon: QrCode, count: 0 },
                    {
                      id: "kasir",
                      label: "2. Kasir POS",
                      icon: Bell,
                      count: pendingCashierCount,
                    },
                    {
                      id: "kitchen",
                      label: "3. Kitchen",
                      icon: ChefHat,
                      count: kitchenActiveCount,
                    },
                    {
                      id: "admin",
                      label: "4. Admin Stok",
                      icon: Package,
                      count: lowStockCount,
                    },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        activeTab === t.id
                          ? "bg-[#522B18] text-white shadow-md"
                          : "bg-white text-[#522B18] border border-[#522B18]/15 hover:bg-[#FDD9C2]/50"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                      {t.count > 0 && (
                        <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#EE535C] text-white text-[10px] font-extrabold">
                          {t.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Order-to-Table Journey Track (Moves Delivery Tray across 4 Stations!) */}
            <div className="rounded-2xl p-4 sm:p-5 bg-white border border-[#522B18]/10 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#522B18]/75">
                <span>Live Order Journey Track</span>
                <span className="text-[#E08E62]">
                  {activeTab === "pelanggan" && "Tahap 1/4 · Pesan dari QR Meja"}
                  {activeTab === "kasir" && "Tahap 2/4 · Notif Masuk & Verifikasi Kasir"}
                  {activeTab === "kitchen" && "Tahap 3/4 · Dimasak & Diantar Kitchen"}
                  {activeTab === "admin" && "Tahap 4/4 · Stok Bahan Otomatis Terpotong"}
                </span>
              </div>
              <div className="relative h-2.5 rounded-full bg-[#FDD9C2]/70 overflow-visible">
                <motion.div
                  animate={{
                    width:
                      activeTab === "pelanggan"
                        ? "14%"
                        : activeTab === "kasir"
                        ? "45%"
                        : activeTab === "kitchen"
                        ? "74%"
                        : "100%",
                  }}
                  transition={{ type: "spring", stiffness: 160, damping: 20 }}
                  className="h-full rounded-full bg-[#522B18]"
                />
                {/* Gliding Serving Tray Icon */}
                <motion.div
                  animate={{
                    left:
                      activeTab === "pelanggan"
                        ? "8%"
                        : activeTab === "kasir"
                        ? "40%"
                        : activeTab === "kitchen"
                        ? "70%"
                        : "93%",
                    y: [0, -3, 0],
                  }}
                  transition={{
                    left: { type: "spring", stiffness: 160, damping: 20 },
                    y: { duration: 1.4, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute -top-3.5 w-9 h-9 rounded-full bg-[#522B18] border-2 border-[#FFFDF9] shadow-md flex items-center justify-center text-[#F6E47A]"
                >
                  <Truck className="w-4 h-4" />
                </motion.div>
              </div>
            </div>

            {/* TAB 1: PELANGGAN QR MEJA */}
            {activeTab === "pelanggan" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-lg font-extrabold text-[#522B18]">
                      Pilih Menu dari {table}
                    </h4>
                    <select
                      value={table}
                      onChange={(e) => setTable(e.target.value)}
                      className="px-4 py-2 rounded-full bg-white border border-[#522B18]/20 text-xs font-bold text-[#522B18]"
                    >
                      {["Meja 01", "Meja 02", "Meja 03", "Meja 04", "Meja 05"].map(
                        (m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {menu.map((item) => {
                      const qty = cart[item.id] || 0;
                      const outOfStock = item.stock <= 0;
                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl p-4 bg-white border border-[#522B18]/10 flex flex-col justify-between gap-3 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FDD9C2]/65 text-[#522B18]">
                                {item.category}
                              </span>
                              <h5 className="text-sm font-extrabold text-[#522B18] mt-2">
                                {item.name}
                              </h5>
                              <p className="text-base font-black text-[#522B18] mt-0.5">
                                {formatIDR(item.price)}
                              </p>
                            </div>
                            <span
                              className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                                item.stock <= item.minStock
                                  ? "bg-[#EE535C]/15 text-[#9B1C24]"
                                  : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              Stok: {item.stock}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-[#522B18]/10">
                            <span className="text-[11px] font-medium text-[#522B18]/65">
                              {item.tag}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                disabled={qty === 0}
                                onClick={() =>
                                  setCart((c) => ({
                                    ...c,
                                    [item.id]: Math.max(0, (c[item.id] || 0) - 1),
                                  }))
                                }
                                className="w-8 h-8 rounded-full bg-[#FDD9C2]/60 hover:bg-[#FDD9C2] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-extrabold">
                                {qty}
                              </span>
                              <button
                                disabled={outOfStock || qty >= item.stock}
                                onClick={() =>
                                  setCart((c) => ({
                                    ...c,
                                    [item.id]: (c[item.id] || 0) + 1,
                                  }))
                                }
                                className="w-8 h-8 rounded-full bg-[#522B18] hover:bg-[#3d1f11] disabled:opacity-30 text-white flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Checkout Panel */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="rounded-3xl p-6 bg-white border-2 border-[#522B18]/12 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-extrabold flex items-center gap-2">
                        <Receipt className="w-4 h-4" />
                        <span>Keranjang · {table}</span>
                      </h4>
                      <span className="text-xs font-semibold text-[#522B18]/60">
                        {cartItems.reduce((s, i) => s + i.qty, 0)} item
                      </span>
                    </div>

                    {cartItems.length === 0 ? (
                      <p className="text-xs text-[#522B18]/60 py-4 text-center">
                        Tambahkan menu di samping untuk memesan.
                      </p>
                    ) : (
                      <div className="space-y-2 text-xs border-y border-[#522B18]/10 py-3">
                        {cartItems.map((i) => (
                          <div key={i.menuId} className="flex justify-between gap-2">
                            <span className="font-semibold">
                              {i.qty}× {i.name}
                            </span>
                            <span className="font-bold">
                              {formatIDR(i.price * i.qty)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <input
                      type="text"
                      placeholder="Catatan dapur (contoh: kurang es)"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF6EE] border border-[#522B18]/15 text-xs text-[#522B18] placeholder:text-[#522B18]/45"
                    />

                    <div className="grid grid-cols-3 gap-2">
                      {(["QRIS", "E-Wallet", "Tunai Kasir"] as const).map((pm) => (
                        <button
                          key={pm}
                          onClick={() => setPaymentMethod(pm)}
                          className={`py-2 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                            paymentMethod === pm
                              ? "bg-[#522B18] text-white border-[#522B18]"
                              : "bg-[#FFF6EE] text-[#522B18] border-[#522B18]/15"
                          }`}
                        >
                          {pm}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-semibold text-[#522B18]/70">
                        Total Bayar
                      </span>
                      <span className="text-xl font-black text-[#522B18]">
                        {formatIDR(cartTotal)}
                      </span>
                    </div>

                    <button
                      disabled={cartItems.length === 0}
                      onClick={handleCheckout}
                      className="w-full py-3.5 rounded-full bg-[#522B18] hover:bg-[#3d1f11] disabled:opacity-40 text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Bayar &amp; Kirim ke Kasir</span>
                    </button>
                  </div>

                  {/* Live Order Status Tracker */}
                  <div className="rounded-3xl p-5 bg-white border border-[#522B18]/10 space-y-2.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#E08E62]">
                      Status Pesanan Live
                    </p>
                    {orders.slice(0, 3).map((ord) => (
                      <div
                        key={ord.id}
                        className="p-3 rounded-2xl bg-[#FFF6EE] flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <p className="font-extrabold">
                            {ord.id} · {ord.table}
                          </p>
                          <p className="text-[#522B18]/65">
                            {formatIDR(ord.total)} · {ord.paymentMethod}
                          </p>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full border text-[10px] font-bold ${
                            STATUS_META[ord.status].badge
                          }`}
                        >
                          {STATUS_META[ord.status].label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: KASIR POS */}
            {activeTab === "kasir" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className={`rounded-3xl p-5 border-2 flex flex-col justify-between gap-4 ${
                      ord.status === "MENUNGGU_KASIR"
                        ? "bg-[#F6E47A]/25 border-[#522B18]"
                        : "bg-white border-[#522B18]/10"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-extrabold">
                          {ord.id} · {ord.table}
                        </span>
                        <span className="text-xs text-[#522B18]/60">
                          {ord.createdAt}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                            STATUS_META[ord.status].badge
                          }`}
                        >
                          {STATUS_META[ord.status].label}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-bold">
                          {ord.paid
                            ? `LUNAS (${ord.paymentMethod})`
                            : `TUNAI (${ord.paymentMethod})`}
                        </span>
                      </div>
                      <ul className="space-y-1 text-xs border-y border-[#522B18]/10 py-3">
                        {ord.items.map((it) => (
                          <li key={it.menuId} className="flex justify-between">
                            <span className="font-semibold">
                              {it.qty}× {it.name}
                            </span>
                            <span>{formatIDR(it.price * it.qty)}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-[#522B18]/70 mt-2">
                        Catatan: {ord.customerNote}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-black">
                        <span>Total</span>
                        <span>{formatIDR(ord.total)}</span>
                      </div>
                      {ord.status === "MENUNGGU_KASIR" ? (
                        <button
                          onClick={() =>
                            updateOrderStatus(ord.id, "DIPROSES_KITCHEN", true)
                          }
                          className="w-full py-3 rounded-full bg-[#522B18] hover:bg-[#3d1f11] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <ChefHat className="w-4 h-4" />
                          <span>Konfirmasi Bayar &amp; Kirim ke Kitchen</span>
                        </button>
                      ) : (
                        <div className="text-center text-xs text-emerald-900 font-bold py-2 rounded-full bg-emerald-100">
                          Sudah Diteruskan ke Kitchen ✓
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: KITCHEN DISPLAY & ANTAR */}
            {activeTab === "kitchen" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {orders
                  .filter((o) => o.status !== "MENUNGGU_KASIR")
                  .map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-3xl p-5 bg-white border-2 border-[#522B18]/12 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-lg font-black">{ord.table}</span>
                          <span
                            className={`px-2.5 py-1 rounded-full border text-[10px] font-bold ${
                              STATUS_META[ord.status].badge
                            }`}
                          >
                            {STATUS_META[ord.status].label}
                          </span>
                        </div>
                        <p className="text-xs text-[#522B18]/60 mb-3">
                          Tiket {ord.id} · Masuk {ord.createdAt}
                        </p>
                        <ul className="space-y-1.5 text-sm border-y border-[#522B18]/10 py-3">
                          {ord.items.map((it) => (
                            <li key={it.menuId} className="font-bold">
                              <span className="text-[#EE535C] mr-2">
                                {it.qty}×
                              </span>
                              {it.name}
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs font-semibold text-[#522B18]/75 mt-2.5">
                          Note: {ord.customerNote}
                        </p>
                      </div>

                      <div>
                        {ord.status === "DIPROSES_KITCHEN" && (
                          <button
                            onClick={() =>
                              updateOrderStatus(ord.id, "SIAP_ANTAR")
                            }
                            className="w-full py-3 rounded-full bg-[#522B18] text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Selesai Masak · Siap Antar</span>
                          </button>
                        )}
                        {ord.status === "SIAP_ANTAR" && (
                          <button
                            onClick={() =>
                              updateOrderStatus(ord.id, "SELESAI_DIANTAR")
                            }
                            className="w-full py-3 rounded-full bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Truck className="w-4 h-4" />
                            <span>Tandai Pesanan Diantar ke Meja</span>
                          </button>
                        )}
                        {ord.status === "SELESAI_DIANTAR" && (
                          <div className="text-center text-xs text-emerald-900 font-bold py-2.5 rounded-full bg-emerald-100">
                            Pesanan Diantar ke Meja ✓
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* TAB 4: ADMIN KONTROL STOK */}
            {activeTab === "admin" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl p-5 bg-white border border-[#522B18]/10">
                    <p className="text-xs font-bold text-[#522B18]/65 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-700" />
                      Omzet Terverifikasi
                    </p>
                    <p className="text-2xl font-black mt-1">
                      {formatIDR(totalRevenue)}
                    </p>
                  </div>
                  <div className="rounded-2xl p-5 bg-white border border-[#522B18]/10">
                    <p className="text-xs font-bold text-[#522B18]/65">
                      Total Pesanan
                    </p>
                    <p className="text-2xl font-black mt-1">
                      {orders.length} Transaksi
                    </p>
                  </div>
                  <div className="rounded-2xl p-5 bg-white border border-[#522B18]/10">
                    <p className="text-xs font-bold text-[#9B1C24] flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Alert Stok Menipis
                    </p>
                    <p className="text-2xl font-black text-[#9B1C24] mt-1">
                      {lowStockCount} Menu
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 rounded-3xl p-5 bg-white border border-[#522B18]/10 space-y-3">
                    <h4 className="text-base font-extrabold">
                      Kontrol Stok Bahan &amp; Menu (Auto-Sync)
                    </h4>
                    {menu.map((item) => {
                      const isLow = item.stock <= item.minStock;
                      return (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFF6EE]"
                        >
                          <div>
                            <p className="text-sm font-extrabold">{item.name}</p>
                            <p className="text-xs text-[#522B18]/65">
                              {item.category} · {formatIDR(item.price)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold ${
                                isLow
                                  ? "bg-[#EE535C]/15 text-[#9B1C24]"
                                  : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              Stok: {item.stock} {isLow ? "(Low)" : ""}
                            </span>
                            <button
                              onClick={() => handleRestock(item.id, 10)}
                              className="px-3.5 py-1.5 rounded-full bg-[#522B18] text-white text-xs font-bold cursor-pointer"
                            >
                              +10 Restock
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <form
                    onSubmit={handleAddMenu}
                    className="lg:col-span-4 rounded-3xl p-6 bg-white border-2 border-[#522B18]/12 space-y-4"
                  >
                    <h4 className="text-base font-extrabold">
                      Tambah Menu Baru ke QR Meja
                    </h4>
                    <input
                      type="text"
                      required
                      placeholder="Nama menu (misal: Es Teh Tarik)"
                      value={newMenuName}
                      onChange={(e) => setNewMenuName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF6EE] border border-[#522B18]/15 text-xs font-medium"
                    />
                    <input
                      type="number"
                      required
                      placeholder="Harga (IDR)"
                      value={newMenuPrice}
                      onChange={(e) => setNewMenuPrice(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF6EE] border border-[#522B18]/15 text-xs font-medium"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#522B18] text-white text-xs font-extrabold cursor-pointer"
                    >
                      + Tambahkan Menu
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#522B18]/65">
            <p>rasa. UMKM Smart Resto OS · Demo Web App by DivergixStudio</p>
            <Link href="/#work" className="text-[#522B18] underline">
              ← Kembali ke DivergixStudio HQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
