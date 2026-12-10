"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  UtensilsCrossed,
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
    id: "m5",
    name: "Matcha Oat Latte Iced",
    category: "Minuman",
    price: 26000,
    stock: 15,
    minStock: 5,
    tag: "New",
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
      { menuId: "m4", name: "Kopi Susu Gula Aren HQ", price: 22000, qty: 2 },
    ],
    total: 108000,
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

const STATUS_META: Record<
  OrderStatus,
  { label: string; badge: string; step: number }
> = {
  MENUNGGU_KASIR: {
    label: "Notif Masuk Kasir",
    badge: "bg-amber-400/15 text-amber-200 border-amber-300/35",
    step: 1,
  },
  DIPROSES_KITCHEN: {
    label: "Dimasak di Kitchen",
    badge: "bg-sky-400/15 text-sky-200 border-sky-300/35",
    step: 2,
  },
  SIAP_ANTAR: {
    label: "Siap Diantar ke Meja",
    badge: "bg-violet-400/15 text-violet-200 border-violet-300/35",
    step: 3,
  },
  SELESAI_DIANTAR: {
    label: "Pesanan Diantar ✓",
    badge: "bg-emerald-400/15 text-emerald-200 border-emerald-300/35",
    step: 4,
  },
};

export default function UmkmRestoDemoPage() {
  const [activeTab, setActiveTab] = useState<
    "pelanggan" | "kasir" | "kitchen" | "admin"
  >("pelanggan");

  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  // Customer QR Table State
  const [table, setTable] = useState("Meja 01");
  const [cart, setCart] = useState<Record<string, number>>({ m1: 1, m4: 1 });
  const [paymentMethod, setPaymentMethod] = useState<
    "QRIS" | "Tunai Kasir" | "E-Wallet"
  >("QRIS");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Admin Add New Menu State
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

    // Auto-deduct stock immediately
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
      `Pesanan ${newOrder.id} (${table}) terkirim! Notifikasi masuk ke Kasir & stok otomatis berkurang.`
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
    const label = STATUS_META[nextStatus].label;
    triggerToast(`Order ${id} diperbarui: ${label}`);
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

  return (
    <div className="min-h-screen bg-[#05080F] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 px-4 sm:px-8 py-3.5 bg-[#05080F]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>DivergixStudio HQ</span>
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <UtensilsCrossed className="w-4 h-4 text-sky-300" />
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-white">
                UMKM Smart Resto &amp; Kitchen OS
              </span>
            </div>
          </div>

          {/* 4-Station Live Role Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/10">
            <button
              onClick={() => setActiveTab("pelanggan")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "pelanggan"
                  ? "bg-white text-[#05080F]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>1. QR Meja</span>
            </button>

            <button
              onClick={() => setActiveTab("kasir")}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "kasir"
                  ? "bg-white text-[#05080F]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>2. Kasir POS</span>
              {pendingCashierCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-amber-400 text-[#05080F] text-[10px] font-extrabold">
                  {pendingCashierCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("kitchen")}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "kitchen"
                  ? "bg-white text-[#05080F]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>3. Kitchen</span>
              {kitchenActiveCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-sky-400 text-[#05080F] text-[10px] font-extrabold">
                  {kitchenActiveCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("admin")}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "admin"
                  ? "bg-white text-[#05080F]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>4. Admin Stok</span>
              {lowStockCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-rose-400 text-[#05080F] text-[10px] font-extrabold">
                  {lowStockCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Live Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 right-5 z-50 max-w-md px-4 py-3 rounded-2xl bg-[#0D1A2F] border border-sky-300/40 shadow-[0_14px_40px_rgba(0,0,0,0.6)] flex items-center gap-2.5 text-xs sm:text-sm text-sky-100"
          >
            <Sparkles className="w-4 h-4 text-sky-300 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Flow Stepper Banner */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 pt-6">
        <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-300">
            <span className="px-2.5 py-1 rounded-full bg-sky-400/15 border border-sky-300/30 text-sky-200 font-semibold">
              Simulasi Real-Time Terhubung
            </span>
            <span>
              Pesan dari <strong>QR Meja</strong> → bayar → notif masuk ke{" "}
              <strong>Kasir</strong> → teruskan ke <strong>Kitchen</strong> →{" "}
              <strong>Antar Pesanan</strong> → stok otomatis terpotong di{" "}
              <strong>Admin</strong>.
            </span>
          </div>
          <span className="text-emerald-300 font-semibold">
            Omzet Hari Ini: {formatIDR(totalRevenue)}
          </span>
        </div>
      </div>

      {/* MAIN WORKSPACE BY ROLE */}
      <main className="max-w-[1380px] mx-auto px-4 sm:px-8 py-8">
        {/* TAB 1: PELANGGAN QR MEJA */}
        {activeTab === "pelanggan" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300">
                    Self-Order QR Meja
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                    Pilih Menu &amp; Pesan Langsung dari Meja
                  </h1>
                </div>
                <select
                  value={table}
                  onChange={(e) => setTable(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-[#0D1729] border border-sky-300/30 text-sm font-semibold text-white"
                >
                  {[
                    "Meja 01",
                    "Meja 02",
                    "Meja 03",
                    "Meja 04",
                    "Meja 05",
                    "Meja 06",
                  ].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {menu.map((item) => {
                  const qty = cart[item.id] || 0;
                  const outOfStock = item.stock <= 0;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl p-5 bg-white/[0.03] border border-white/10 hover:border-sky-300/30 transition-all flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] text-slate-300">
                            {item.category}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                              item.stock <= item.minStock
                                ? "bg-rose-400/15 text-rose-200 border border-rose-300/30"
                                : "bg-emerald-400/10 text-emerald-200"
                            }`}
                          >
                            Stok: {item.stock}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-white">
                          {item.name}
                        </h3>
                        <p className="text-lg font-bold text-sky-300 mt-1">
                          {formatIDR(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <span className="text-[11px] text-slate-400">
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
                            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">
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
                            className="w-8 h-8 rounded-lg bg-sky-300 hover:bg-sky-200 disabled:opacity-30 text-[#05080F] flex items-center justify-center cursor-pointer"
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

            {/* Right: Checkout & Live Order Tracker */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-3xl p-6 bg-[#0B1424] border border-white/15 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-sky-300" />
                    <span>Keranjang · {table}</span>
                  </h2>
                  <span className="text-xs text-slate-400">
                    {cartItems.reduce((s, i) => s + i.qty, 0)} item
                  </span>
                </div>

                {cartItems.length === 0 ? (
                  <p className="text-sm text-slate-400 py-4 text-center">
                    Pilih menu di samping untuk mulai memesan.
                  </p>
                ) : (
                  <div className="space-y-2.5 text-sm border-y border-white/10 py-4">
                    {cartItems.map((i) => (
                      <div key={i.menuId} className="flex justify-between gap-2">
                        <span className="text-slate-200">
                          {i.qty}× {i.name}
                        </span>
                        <span className="font-medium text-white shrink-0">
                          {formatIDR(i.price * i.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Catatan dapur (contoh: tidak pedas, kurang es)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder:text-slate-500"
                />

                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                    Metode Pembayaran
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["QRIS", "E-Wallet", "Tunai Kasir"] as const).map((pm) => (
                      <button
                        key={pm}
                        onClick={() => setPaymentMethod(pm)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          paymentMethod === pm
                            ? "bg-white text-[#05080F] border-white"
                            : "bg-white/[0.04] text-slate-300 border-white/10"
                        }`}
                      >
                        {pm}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-slate-400">Total Bayar</span>
                  <span className="text-2xl font-bold text-sky-300">
                    {formatIDR(cartTotal)}
                  </span>
                </div>

                <button
                  disabled={cartItems.length === 0}
                  onClick={handleCheckout}
                  className="btn-metallic w-full py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Bayar &amp; Kirim ke Kasir</span>
                </button>
              </div>

              {/* Live Order Status Tracker for Customer */}
              <div className="rounded-3xl p-5 bg-white/[0.025] border border-white/10 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Lacak Status Pesanan Live
                </p>
                {orders.slice(0, 3).map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {ord.id} · {ord.table}
                      </p>
                      <p className="text-slate-400 mt-0.5">
                        {formatIDR(ord.total)} · {ord.paymentMethod}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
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

        {/* TAB 2: KASIR POS & NOTIFIKASI */}
        {activeTab === "kasir" && (
          <div className="space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-amber-300">
                Station Kasir · Real-Time Notification
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                Verifikasi Pembayaran &amp; Teruskan ke Kitchen
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 ${
                    ord.status === "MENUNGGU_KASIR"
                      ? "bg-amber-400/[0.06] border-amber-300/40"
                      : "bg-white/[0.03] border-white/10"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-bold text-white">
                        {ord.id} · {ord.table}
                      </span>
                      <span className="text-xs text-slate-400">
                        {ord.createdAt}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${
                          STATUS_META[ord.status].badge
                        }`}
                      >
                        {STATUS_META[ord.status].label}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          ord.paid
                            ? "bg-emerald-400/15 text-emerald-200"
                            : "bg-rose-400/15 text-rose-200"
                        }`}
                      >
                        {ord.paid
                          ? `LUNAS (${ord.paymentMethod})`
                          : `BELUM BAYAR (${ord.paymentMethod})`}
                      </span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300 border-y border-white/10 py-3">
                      {ord.items.map((it) => (
                        <li key={it.menuId} className="flex justify-between">
                          <span>
                            {it.qty}× {it.name}
                          </span>
                          <span>{formatIDR(it.price * it.qty)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-slate-400 mt-2">
                      Catatan: {ord.customerNote}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-bold">
                      <span>Total</span>
                      <span className="text-sky-300">
                        {formatIDR(ord.total)}
                      </span>
                    </div>
                    {ord.status === "MENUNGGU_KASIR" ? (
                      <button
                        onClick={() =>
                          updateOrderStatus(ord.id, "DIPROSES_KITCHEN", true)
                        }
                        className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#05080F] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <ChefHat className="w-4 h-4" />
                        <span>Konfirmasi Bayar &amp; Kirim ke Kitchen</span>
                      </button>
                    ) : (
                      <div className="text-center text-xs text-emerald-300 font-medium py-2 rounded-xl bg-emerald-400/10">
                        Sudah diteruskan ke Kitchen ✓
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: KITCHEN DISPLAY SYSTEM (KDS) & ANTAR */}
        {activeTab === "kitchen" && (
          <div className="space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300">
                Kitchen Display System (KDS) &amp; Pengantaran
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                Antrean Masak Dapur &amp; Status Pengantaran Meja
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {orders
                .filter((o) => o.status !== "MENUNGGU_KASIR")
                .map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-2xl p-5 bg-white/[0.03] border border-white/12 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-lg font-bold text-white">
                          {ord.table}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
                            STATUS_META[ord.status].badge
                          }`}
                        >
                          {STATUS_META[ord.status].label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mb-3">
                        Tiket {ord.id} · Masuk {ord.createdAt}
                      </p>
                      <ul className="space-y-2 text-sm text-white border-y border-white/10 py-3">
                        {ord.items.map((it) => (
                          <li key={it.menuId} className="font-medium">
                            <span className="text-sky-300 font-bold mr-2">
                              {it.qty}×
                            </span>
                            {it.name}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-amber-200/90 mt-3">
                        Note: {ord.customerNote}
                      </p>
                    </div>

                    <div>
                      {ord.status === "DIPROSES_KITCHEN" && (
                        <button
                          onClick={() =>
                            updateOrderStatus(ord.id, "SIAP_ANTAR")
                          }
                          className="w-full py-3 rounded-xl bg-sky-300 hover:bg-sky-200 text-[#05080F] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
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
                          className="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#05080F] text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Truck className="w-4 h-4" />
                          <span>Tandai Pesanan Diantar ke Meja</span>
                        </button>
                      )}
                      {ord.status === "SELESAI_DIANTAR" && (
                        <div className="text-center text-xs text-emerald-300 font-semibold py-2.5 rounded-xl bg-emerald-400/10">
                          Pesanan Selesai Diantar ✓
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 4: ADMIN KONTROL STOK & ANALITIK */}
        {activeTab === "admin" && (
          <div className="space-y-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10">
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-300" />
                  Omzet Terverifikasi
                </p>
                <p className="text-2xl font-bold text-white mt-1.5">
                  {formatIDR(totalRevenue)}
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10">
                <p className="text-xs text-slate-400">Total Transaksi</p>
                <p className="text-2xl font-bold text-sky-300 mt-1.5">
                  {orders.length} Pesanan
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-white/[0.03] border border-white/10">
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-300" />
                  Alert Stok Menipis
                </p>
                <p className="text-2xl font-bold text-rose-300 mt-1.5">
                  {lowStockCount} Menu
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Inventory Table */}
              <div className="lg:col-span-8 rounded-2xl p-6 bg-white/[0.025] border border-white/10 space-y-4">
                <h2 className="text-lg font-semibold text-white">
                  Kontrol Stok Bahan &amp; Menu (Otomatis Terpotong)
                </h2>
                <div className="space-y-2.5">
                  {menu.map((item) => {
                    const isLow = item.stock <= item.minStock;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.category} · {formatIDR(item.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              isLow
                                ? "bg-rose-400/15 text-rose-200 border border-rose-300/35"
                                : "bg-emerald-400/10 text-emerald-200"
                            }`}
                          >
                            Stok: {item.stock} {isLow ? "(Low)" : ""}
                          </span>
                          <button
                            onClick={() => handleRestock(item.id, 10)}
                            className="px-3 py-1.5 rounded-lg bg-sky-300/15 hover:bg-sky-300/25 border border-sky-300/30 text-xs font-semibold text-sky-200 cursor-pointer"
                          >
                            +10 Restock
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Add Menu Form */}
              <form
                onSubmit={handleAddMenu}
                className="lg:col-span-4 rounded-2xl p-6 bg-[#0B1424] border border-white/15 space-y-4"
              >
                <h3 className="text-base font-semibold text-white">
                  Tambah Menu Baru ke QR Meja
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Nama menu (misal: Es Teh Tarik)"
                  value={newMenuName}
                  onChange={(e) => setNewMenuName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white"
                />
                <input
                  type="number"
                  required
                  placeholder="Harga (IDR)"
                  value={newMenuPrice}
                  onChange={(e) => setNewMenuPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white"
                />
                <button
                  type="submit"
                  className="btn-metallic w-full py-3 rounded-xl text-xs font-bold cursor-pointer"
                >
                  + Tambahkan Menu
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
