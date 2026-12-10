"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  ChevronDown,
  ChevronUp,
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

const SCENES = [
  { id: "hero", label: "Overview", short: "01", bg: "#FDD9C2", accent: "#E08E62" },
  { id: "pelanggan", label: "1. QR Meja", short: "02", bg: "#FFFDF9", accent: "#E08E62" },
  { id: "kasir", label: "2. Kasir POS", short: "03", bg: "#FFF8E7", accent: "#D97706" },
  { id: "kitchen", label: "3. Kitchen", short: "04", bg: "#FDECE3", accent: "#EE535C" },
  { id: "admin", label: "4. Admin Stok", short: "05", bg: "#F3FAF6", accent: "#0D4F2B" },
] as const;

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
  // Single-page locked viewport scene state (0..4) + direction for 3D morph choreography
  const [sceneIndex, setSceneIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Mouse 3D parallax state across the single locked viewport
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  // Live 4-Station POS State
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

  useEffect(() => {
    const t = setTimeout(() => setPreloaderDone(true), 1050);
    return () => clearTimeout(t);
  }, []);

  const goToScene = useCallback((nextIdx: number) => {
    setSceneIndex((curr) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, nextIdx));
      if (clamped === curr) return curr;
      setDirection(clamped > curr ? 1 : -1);
      return clamped;
    });
  }, []);

  // Scroll-to-Morph: Wheel & Keyboard change scene IN PLACE instead of scrolling downward!
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      // Allow inner scrollable lists to scroll naturally if they have overflow
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest("[data-inner-scroll='true']") as HTMLElement | null;
      if (scrollable) {
        const atTop = scrollable.scrollTop <= 0;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >=
          scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) < 18) return;
      e.preventDefault();

      const now = Date.now();
      if (now - wheelLockRef.current < 620) return;
      wheelLockRef.current = now;

      if (e.deltaY > 0) {
        goToScene(sceneIndex + 1);
      } else {
        goToScene(sceneIndex - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToScene(sceneIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToScene(sceneIndex - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sceneIndex, goToScene]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const diff = touchStartYRef.current - e.changedTouches[0].clientY;
    touchStartYRef.current = null;
    if (Math.abs(diff) > 48) {
      goToScene(diff > 0 ? sceneIndex + 1 : sceneIndex - 1);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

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
      `Pesanan ${newOrder.id} (${table}) terkirim! Scroll ke Kasir untuk verifikasi.`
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

  const currentScene = SCENES[sceneIndex];

  // 3D Spatial Morph Variants for Every Scroll Transition
  const morphVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      y: dir > 0 ? 75 : -75,
      scale: 0.92,
      rotateX: dir > 0 ? 14 : -14,
    }),
    center: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      y: dir > 0 ? -75 : 75,
      scale: 0.94,
      rotateX: dir > 0 ? -12 : 12,
    }),
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      animate={{ backgroundColor: currentScene.bg }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-screen w-screen overflow-hidden text-[#522B18] flex flex-col justify-between px-4 sm:px-9 pt-5 pb-5 select-none"
    >
      {/* Kinetic Pill-to-Wordmark Preloader (Juno signature) */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="fixed inset-0 z-[100] bg-[#FDD9C2] flex flex-col items-center justify-center gap-4"
          >
            <div className="flex items-center gap-3">
              {[0, 1, 2].map((idx) => (
                <motion.span
                  key={idx}
                  initial={{ height: 64, width: 22, borderRadius: 999 }}
                  animate={{
                    height: [64, 24, 10],
                    width: [22, 46, 10],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.68,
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
              transition={{ duration: 0.5, delay: 0.32 }}
              className="text-[72px] sm:text-[92px] font-black tracking-[-0.06em] leading-none text-[#522B18]"
            >
              rasa.
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PERSISTENT 3D PARALLAX BACKGROUND FLOATING ORBS & RINGS (Morph on every scene!) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: mouse.x * -45 + sceneIndex * 30,
          y: mouse.y * -35,
          rotate: sceneIndex * 38,
          scale: 1 + sceneIndex * 0.06,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 24 }}
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border-[18px] border-white/55 opacity-70"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: mouse.x * 55 - sceneIndex * 24,
          y: mouse.y * 40,
          scale: 1.05 - sceneIndex * 0.05,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 24 }}
        className="pointer-events-none absolute -bottom-28 -left-24 w-[360px] h-[360px] rounded-full bg-[#FDD9C2]/55 blur-2xl"
      />

      {/* Live Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-5 right-5 z-50 max-w-md px-5 py-3 rounded-full bg-[#522B18] text-[#FFFDF9] shadow-[0_14px_40px_rgba(82,43,24,0.35)] flex items-center gap-2.5 text-xs font-medium"
          >
            <Sparkles className="w-4 h-4 text-[#F6E47A] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PINNED TOP BAR (Always stays in place while content morphs!) */}
      <header className="relative z-30 max-w-[1360px] w-full mx-auto flex items-center justify-between gap-4 shrink-0">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#522B18]/10 hover:bg-[#522B18]/15 text-xs font-bold text-[#522B18] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>DivergixStudio HQ</span>
        </Link>

        <button
          onClick={() => goToScene(0)}
          className="text-[38px] sm:text-[48px] font-black tracking-[-0.06em] leading-none text-[#522B18] cursor-pointer"
        >
          rasa.
        </button>

        <div className="flex items-center gap-2.5 text-xs font-bold text-[#522B18]/80">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 border border-[#522B18]/10">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Scroll to Morph · {currentScene.short}/05</span>
          </span>
        </div>
      </header>

      {/* RIGHT-EDGE VERTICAL 5-SCENE 3D MORPH RAIL */}
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5">
        <button
          onClick={() => goToScene(sceneIndex - 1)}
          disabled={sceneIndex === 0}
          className="p-1.5 rounded-full bg-white/70 hover:bg-white disabled:opacity-30 text-[#522B18] cursor-pointer"
          aria-label="Previous scene"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        {SCENES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => goToScene(idx)}
            title={s.label}
            className={`transition-all rounded-full cursor-pointer ${
              idx === sceneIndex
                ? "w-3 h-8 bg-[#522B18]"
                : "w-2.5 h-2.5 bg-[#522B18]/25 hover:bg-[#522B18]/55"
            }`}
          />
        ))}
        <button
          onClick={() => goToScene(sceneIndex + 1)}
          disabled={sceneIndex === SCENES.length - 1}
          className="p-1.5 rounded-full bg-white/70 hover:bg-white disabled:opacity-30 text-[#522B18] cursor-pointer"
          aria-label="Next scene"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* CENTER LOCKED 3D MORPH STAGE (Content morphs IN PLACE on scroll!) */}
      <main className="relative z-20 flex-1 w-full max-w-[1280px] mx-auto flex items-center justify-center overflow-hidden [perspective:1400px] py-3">
        <AnimatePresence mode="wait" custom={direction}>
          {/* ========================================================== */}
          {/* SCENE 0: JUNO HERO WITH 3D MOUSE PARALLAX                  */}
          {/* ========================================================== */}
          {sceneIndex === 0 && (
            <motion.section
              key="scene-hero"
              custom={direction}
              variants={morphVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left 3D Parallax Focal Drink + Thick White Ring + 3 Badges */}
              <div className="lg:col-span-6 relative flex items-center justify-center">
                <motion.div
                  animate={{ x: mouse.x * -18, y: mouse.y * -14 }}
                  transition={{ type: "spring", stiffness: 130, damping: 20 }}
                  className="hidden sm:block absolute -top-3 left-6 z-20"
                >
                  <p
                    className="text-2xl leading-tight text-[#522B18] -rotate-6"
                    style={{ fontFamily: "var(--font-caveat), cursive" }}
                  >
                    Scan QR.
                    <br />
                    Langsung masak.
                  </p>
                  <svg width="52" height="30" viewBox="0 0 56 34" fill="none" className="ml-6 mt-1">
                    <path
                      d="M4 4 C 14 22, 30 28, 48 24 M 41 18 L 50 24 L 42 30"
                      stroke="#522B18"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>

                <div className="relative w-[280px] h-[280px] sm:w-[355px] sm:h-[355px] flex items-center justify-center">
                  {/* Far Ring Layer */}
                  <motion.div
                    animate={{ x: mouse.x * -14, y: mouse.y * -14 }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    className="absolute inset-0 rounded-full border-[14px] sm:border-[18px] border-white shadow-[0_24px_60px_rgba(82,43,24,0.12)]"
                  />

                  {/* Mid 3D Tilting Signature Drink Card */}
                  <motion.div
                    animate={{
                      rotateZ: -6,
                      rotateX: mouse.y * -14,
                      rotateY: mouse.x * 16,
                      x: mouse.x * 20,
                      y: mouse.y * 14,
                    }}
                    transition={{ type: "spring", stiffness: 160, damping: 20 }}
                    className="relative z-10 w-[195px] h-[250px] sm:w-[235px] sm:h-[305px] rounded-[30px] overflow-hidden border-[6px] border-white shadow-[0_28px_60px_rgba(82,43,24,0.24)] bg-[#FFFDF9]"
                  >
                    <img
                      src="/images/resto-drink-matcha.jpg"
                      alt="Matcha Oat Latte"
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

                  {/* Foreground Stat Badges */}
                  <motion.div
                    animate={{ x: mouse.x * 30, y: mouse.y * 18 }}
                    transition={{ type: "spring", stiffness: 150, damping: 20 }}
                    className="absolute -left-5 sm:-left-9 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20"
                  >
                    {[
                      { big: "QR", sub: "Order Meja" },
                      { big: "0s", sub: "Notif Kasir" },
                      { big: "Auto", sub: "Potong Stok" },
                    ].map((badge) => (
                      <div
                        key={badge.sub}
                        className="w-[70px] h-[70px] sm:w-[78px] sm:h-[78px] rounded-full bg-white shadow-[0_10px_28px_rgba(82,43,24,0.14)] flex flex-col items-center justify-center text-center p-1"
                      >
                        <span className="text-sm font-black text-[#522B18] leading-none">
                          {badge.big}
                        </span>
                        <span className="text-[9px] font-semibold text-[#522B18]/75 leading-tight mt-0.5">
                          {badge.sub}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>

              {/* Right Headline Stack */}
              <motion.div
                animate={{ x: mouse.x * 12, y: mouse.y * 8 }}
                transition={{ type: "spring", stiffness: 120, damping: 22 }}
                className="lg:col-span-6 space-y-4"
              >
                <h1
                  className="text-[58px] sm:text-[80px] lg:text-[94px] font-extrabold uppercase leading-[0.88] tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-condensed), sans-serif" }}
                >
                  <span className="block text-white drop-shadow-[0_4px_16px_rgba(82,43,24,0.08)]">
                    ORDER
                  </span>
                  <span className="block text-[#522B18]">MEETS</span>
                  <span className="block text-[#522B18]">KITCHEN</span>
                </h1>

                <p className="text-sm sm:text-base leading-relaxed text-[#522B18]/85 max-w-md font-medium">
                  Scroll ke bawah untuk{" "}
                  <strong className="font-extrabold text-[#522B18]">
                    morph langsung
                  </strong>{" "}
                  ke tiap station (QR Meja → Kasir POS → Kitchen → Admin Stok)
                  tanpa pindah halaman!
                </p>

                <svg width="180" height="12" viewBox="0 0 190 14" fill="none" className="text-white">
                  <path
                    d="M2 8 Q 22 2, 42 8 T 82 8 T 122 8 T 162 8 T 188 7"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => goToScene(1)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#522B18] hover:bg-[#3d1f11] text-[#FFFDF9] text-sm font-bold shadow-[0_12px_30px_rgba(82,43,24,0.28)] cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>Mulai Order Meja</span>
                  </button>
                  <button
                    onClick={() => goToScene(2)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/85 hover:bg-white text-[#522B18] text-sm font-bold cursor-pointer"
                  >
                    <span>Lihat Kasir &amp; Kitchen</span>
                  </button>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 1: QR MEJA SELF-ORDER (3D PARALLAX STAGE)            */}
          {/* ========================================================== */}
          {sceneIndex === 1 && (
            <motion.section
              key="scene-qr"
              custom={direction}
              variants={morphVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full max-h-[72vh] grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              <div
                data-inner-scroll="true"
                className="lg:col-span-8 rounded-[30px] p-5 bg-[#FFF6EE]/90 border-2 border-[#522B18]/12 overflow-y-auto flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E08E62]">
                      Scene 02 · Self-Order QR Meja
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-[#522B18]">
                      Pilih Menu Favorit ({table})
                    </h2>
                  </div>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {menu.map((item) => {
                    const qty = cart[item.id] || 0;
                    const outOfStock = item.stock <= 0;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl p-3.5 bg-white border border-[#522B18]/10 flex flex-col justify-between gap-2.5 shadow-sm"
                      >
                        <div>
                          {item.image && (
                            <div className="h-20 w-full rounded-xl overflow-hidden mb-2 bg-[#FFF6EE]">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FDD9C2]/70">
                              {item.category}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                item.stock <= item.minStock
                                  ? "bg-[#EE535C]/15 text-[#9B1C24]"
                                  : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              Stok {item.stock}
                            </span>
                          </div>
                          <h3 className="text-xs sm:text-sm font-extrabold mt-1.5 leading-snug">
                            {item.name}
                          </h3>
                          <p className="text-sm font-black mt-0.5">
                            {formatIDR(item.price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-[#522B18]/10">
                          <span className="text-[10px] text-[#522B18]/60">
                            {item.tag}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              disabled={qty === 0}
                              onClick={() =>
                                setCart((c) => ({
                                  ...c,
                                  [item.id]: Math.max(0, (c[item.id] || 0) - 1),
                                }))
                              }
                              className="w-7 h-7 rounded-full bg-[#FDD9C2]/70 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-extrabold">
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
                              className="w-7 h-7 rounded-full bg-[#522B18] disabled:opacity-30 text-white flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Checkout Panel with subtle 3D parallax */}
              <motion.div
                animate={{ rotateY: mouse.x * -5, rotateX: mouse.y * 4 }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className="lg:col-span-4 rounded-[30px] p-5 bg-white border-2 border-[#522B18]/15 flex flex-col justify-between gap-3 shadow-[0_20px_50px_rgba(82,43,24,0.08)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold flex items-center gap-1.5">
                      <Receipt className="w-4 h-4" />
                      <span>Keranjang · {table}</span>
                    </h3>
                    <span className="text-xs font-bold text-[#E08E62]">
                      {cartItems.reduce((s, i) => s + i.qty, 0)} item
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs border-y border-[#522B18]/10 py-2.5 max-h-28 overflow-y-auto">
                    {cartItems.length === 0 ? (
                      <p className="text-[#522B18]/55 text-center py-2">
                        Pilih menu di samping.
                      </p>
                    ) : (
                      cartItems.map((i) => (
                        <div key={i.menuId} className="flex justify-between gap-2">
                          <span className="font-semibold truncate">
                            {i.qty}× {i.name}
                          </span>
                          <span className="font-bold shrink-0">
                            {formatIDR(i.price * i.qty)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <input
                    type="text"
                    placeholder="Catatan dapur (kurang es, pedas)..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FFF6EE] border border-[#522B18]/15 text-xs"
                  />

                  <div className="grid grid-cols-3 gap-1.5">
                    {(["QRIS", "E-Wallet", "Tunai Kasir"] as const).map((pm) => (
                      <button
                        key={pm}
                        onClick={() => setPaymentMethod(pm)}
                        className={`py-2 rounded-full text-[10px] font-bold border cursor-pointer ${
                          paymentMethod === pm
                            ? "bg-[#522B18] text-white border-[#522B18]"
                            : "bg-[#FFF6EE] text-[#522B18] border-[#522B18]/15"
                        }`}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#522B18]/10">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-[#522B18]/70">
                      Total Bayar
                    </span>
                    <span className="text-xl font-black">
                      {formatIDR(cartTotal)}
                    </span>
                  </div>
                  <button
                    disabled={cartItems.length === 0}
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-full bg-[#522B18] hover:bg-[#3d1f11] disabled:opacity-40 text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Bayar &amp; Kirim Notif Kasir</span>
                  </button>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 2: KASIR POS & REAL-TIME NOTIF                       */}
          {/* ========================================================== */}
          {sceneIndex === 2 && (
            <motion.section
              key="scene-kasir"
              custom={direction}
              variants={morphVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full max-h-[72vh] rounded-[30px] p-6 bg-white/90 border-2 border-[#522B18]/12 flex flex-col gap-5 overflow-hidden shadow-[0_24px_60px_rgba(82,43,24,0.08)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
                    Scene 03 · Station Kasir POS
                  </p>
                  <h2 className="text-2xl font-black text-[#522B18]">
                    Notifikasi Masuk &amp; Teruskan ke Kitchen
                  </h2>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#F6E47A] text-[#522B18] text-xs font-extrabold">
                  {pendingCashierCount} Menunggu Konfirmasi · Omzet{" "}
                  {formatIDR(totalRevenue)}
                </span>
              </div>

              <div
                data-inner-scroll="true"
                className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-1"
              >
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className={`rounded-2xl p-4 border-2 flex flex-col justify-between gap-3 ${
                      ord.status === "MENUNGGU_KASIR"
                        ? "bg-[#F6E47A]/25 border-[#522B18]"
                        : "bg-[#FFFDF9] border-[#522B18]/10"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between text-sm font-extrabold mb-1.5">
                        <span>
                          {ord.id} · {ord.table}
                        </span>
                        <span className="text-xs text-[#522B18]/60">
                          {ord.createdAt}
                        </span>
                      </div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold mb-2 ${
                          STATUS_META[ord.status].badge
                        }`}
                      >
                        {STATUS_META[ord.status].label}
                      </span>
                      <ul className="space-y-1 text-xs border-y border-[#522B18]/10 py-2">
                        {ord.items.map((it) => (
                          <li key={it.menuId} className="flex justify-between">
                            <span className="font-semibold">
                              {it.qty}× {it.name}
                            </span>
                            <span>{formatIDR(it.price * it.qty)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-black">
                        <span>{ord.paymentMethod}</span>
                        <span>{formatIDR(ord.total)}</span>
                      </div>
                      {ord.status === "MENUNGGU_KASIR" ? (
                        <button
                          onClick={() =>
                            updateOrderStatus(ord.id, "DIPROSES_KITCHEN", true)
                          }
                          className="w-full py-2.5 rounded-full bg-[#522B18] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ChefHat className="w-3.5 h-3.5" />
                          <span>Konfirmasi &amp; Kirim ke Kitchen</span>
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
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 3: KITCHEN DISPLAY (KDS) & ANTAR MEJA                */}
          {/* ========================================================== */}
          {sceneIndex === 3 && (
            <motion.section
              key="scene-kitchen"
              custom={direction}
              variants={morphVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full max-h-[72vh] rounded-[30px] p-6 bg-white/90 border-2 border-[#522B18]/12 flex flex-col gap-5 overflow-hidden shadow-[0_24px_60px_rgba(82,43,24,0.08)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EE535C]">
                    Scene 04 · Kitchen Display System (KDS)
                  </p>
                  <h2 className="text-2xl font-black text-[#522B18]">
                    Antrean Dapur &amp; Pengantaran ke Meja
                  </h2>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#FDD9C2] text-[#522B18] text-xs font-extrabold">
                  {kitchenActiveCount} Tiket Aktif di Dapur
                </span>
              </div>

              <div
                data-inner-scroll="true"
                className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-1"
              >
                {orders
                  .filter((o) => o.status !== "MENUNGGU_KASIR")
                  .map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-2xl p-4 bg-[#FFFDF9] border-2 border-[#522B18]/12 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-base font-black">{ord.table}</span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                              STATUS_META[ord.status].badge
                            }`}
                          >
                            {STATUS_META[ord.status].label}
                          </span>
                        </div>
                        <ul className="space-y-1 text-sm border-y border-[#522B18]/10 py-2.5">
                          {ord.items.map((it) => (
                            <li key={it.menuId} className="font-bold">
                              <span className="text-[#EE535C] mr-1.5">
                                {it.qty}×
                              </span>
                              {it.name}
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-[#522B18]/70 mt-2">
                          Note: {ord.customerNote}
                        </p>
                      </div>

                      <div>
                        {ord.status === "DIPROSES_KITCHEN" && (
                          <button
                            onClick={() =>
                              updateOrderStatus(ord.id, "SIAP_ANTAR")
                            }
                            className="w-full py-2.5 rounded-full bg-[#522B18] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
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
                            className="w-full py-2.5 rounded-full bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Truck className="w-4 h-4" />
                            <span>Tandai Pesanan Diantar</span>
                          </button>
                        )}
                        {ord.status === "SELESAI_DIANTAR" && (
                          <div className="text-center text-xs text-emerald-900 font-bold py-2 rounded-full bg-emerald-100">
                            Pesanan Diantar ke Meja ✓
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* ========================================================== */}
          {/* SCENE 4: ADMIN KONTROL STOK & ANALITIK                     */}
          {/* ========================================================== */}
          {sceneIndex === 4 && (
            <motion.section
              key="scene-admin"
              custom={direction}
              variants={morphVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full max-h-[72vh] rounded-[30px] p-6 bg-white/92 border-2 border-[#0D4F2B]/15 flex flex-col gap-4 overflow-hidden shadow-[0_24px_60px_rgba(13,79,43,0.08)]"
            >
              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="rounded-2xl p-3.5 bg-[#F3FAF6] border border-[#0D4F2B]/15">
                  <p className="text-[11px] font-bold text-[#0D4F2B]/70 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Omzet Live
                  </p>
                  <p className="text-lg sm:text-2xl font-black text-[#0D4F2B]">
                    {formatIDR(totalRevenue)}
                  </p>
                </div>
                <div className="rounded-2xl p-3.5 bg-[#FFF6EE] border border-[#522B18]/10">
                  <p className="text-[11px] font-bold text-[#522B18]/70">
                    Total Order
                  </p>
                  <p className="text-lg sm:text-2xl font-black">
                    {orders.length} Transaksi
                  </p>
                </div>
                <div className="rounded-2xl p-3.5 bg-[#FEF2F2] border border-[#EE535C]/20">
                  <p className="text-[11px] font-bold text-[#9B1C24] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Low Stock
                  </p>
                  <p className="text-lg sm:text-2xl font-black text-[#9B1C24]">
                    {lowStockCount} Menu
                  </p>
                </div>
              </div>

              <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div
                  data-inner-scroll="true"
                  className="lg:col-span-8 overflow-y-auto space-y-2 pr-1"
                >
                  {menu.map((item) => {
                    const isLow = item.stock <= item.minStock;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FFF6EE]"
                      >
                        <div>
                          <p className="text-xs sm:text-sm font-extrabold">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#522B18]/65">
                            {item.category} · {formatIDR(item.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              isLow
                                ? "bg-[#EE535C]/15 text-[#9B1C24]"
                                : "bg-emerald-100 text-emerald-900"
                            }`}
                          >
                            Stok: {item.stock}
                          </span>
                          <button
                            onClick={() => handleRestock(item.id, 10)}
                            className="px-3 py-1 rounded-full bg-[#522B18] text-white text-[11px] font-bold cursor-pointer"
                          >
                            +10
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleAddMenu}
                  className="lg:col-span-4 rounded-2xl p-4 bg-[#FFF6EE] border border-[#522B18]/12 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-extrabold">
                      Tambah Menu Baru ke QR Meja
                    </h3>
                    <input
                      type="text"
                      required
                      placeholder="Nama menu (misal: Es Teh Tarik)"
                      value={newMenuName}
                      onChange={(e) => setNewMenuName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#522B18]/15 text-xs"
                    />
                    <input
                      type="number"
                      required
                      placeholder="Harga (IDR)"
                      value={newMenuPrice}
                      onChange={(e) => setNewMenuPrice(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#522B18]/15 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-[#522B18] text-white text-xs font-extrabold cursor-pointer"
                  >
                    + Tambahkan Menu
                  </button>
                </form>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* PINNED BOTTOM FLOATING JUNO NAV BAR (Always visible!) */}
      <footer className="relative z-30 max-w-[1360px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="hidden md:flex items-center gap-2">
          {["QR", "POS", "KDS"].map((code) => (
            <span
              key={code}
              className="w-8 h-8 rounded-full bg-[#522B18] text-[#FDD9C2] text-[10px] font-extrabold flex items-center justify-center"
            >
              {code}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { idx: 0, label: "Overview", icon: Sparkles, count: 0 },
            { idx: 1, label: "1. QR Meja", icon: QrCode, count: 0 },
            { idx: 2, label: "2. Kasir", icon: Bell, count: pendingCashierCount },
            { idx: 3, label: "3. Kitchen", icon: ChefHat, count: kitchenActiveCount },
            { idx: 4, label: "4. Admin", icon: Package, count: lowStockCount },
          ].map((b) => {
            const Icon = b.icon;
            const active = sceneIndex === b.idx;
            return (
              <button
                key={b.label}
                onClick={() => goToScene(b.idx)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#522B18] text-white shadow-md"
                    : "bg-white/65 hover:bg-white text-[#522B18]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{b.label}</span>
                {b.count > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#EE535C] text-white text-[9px] font-black">
                    {b.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => goToScene((sceneIndex + 1) % SCENES.length)}
          className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white text-[#522B18] text-xs font-extrabold shadow-sm hover:shadow transition-all cursor-pointer"
        >
          <span className="w-7 h-7 rounded-full bg-[#522B18] text-white flex items-center justify-center">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <span>
            {sceneIndex < SCENES.length - 1 ? "Scroll / Next" : "Kembali ke Awal"}
          </span>
        </button>
      </footer>
    </motion.div>
  );
}
