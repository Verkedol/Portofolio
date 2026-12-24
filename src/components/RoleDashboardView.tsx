"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  FileText,
  LogIn,
  LogOut,
  MapPin,
  Mic2,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  BANDUNG_AREAS,
  TALENT_CATEGORIES,
  type BandungSpecificArea,
  type EventType,
  type TalentCategory,
  type UserRole,
} from "@/types/panggunghub";
import { formatIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";

interface RoleDashboardViewProps {
  exploreHref?: string;
  hqBackHref?: string;
}

const SPECIFIC_AREAS = BANDUNG_AREAS.slice(1) as BandungSpecificArea[];

export function RoleDashboardView({
  exploreHref = "/",
  hqBackHref,
}: RoleDashboardViewProps) {
  const {
    mode,
    currentUser,
    talents,
    bookings,
    briefs,
    proposals,
    gigApplications,
    switchDemoRole,
    loginWithEmail,
    registerAccount,
    logout,
    updateBookingEscrow,
    submitBriefProposal,
    acceptProposal,
    createEventOrGig,
    updateGigApplicationStatus,
    updateTalentProfileAndPackages,
  } = usePanggungHub();

  // Auth panel state
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [authEmail, setAuthEmail] = useState("klien@panggunghub.id");
  const [authPassword, setAuthPassword] = useState("bandung2027");
  const [authName, setAuthName] = useState("Dina Kartika");
  const [authRole, setAuthRole] = useState<UserRole>("client");
  const [authArea, setAuthArea] = useState<BandungSpecificArea>(
    "Bandung Pusat & Braga"
  );
  const [authWhatsapp, setAuthWhatsapp] = useState("+628122011889");
  const [authFeedback, setAuthFeedback] = useState<string | null>(null);

  // Talent Package Editor state
  const activeTalentProfile = useMemo(
    () =>
      talents.find((t) => t.profile_id === currentUser?.id) || talents[0],
    [talents, currentUser]
  );
  const [talentBioDraft, setTalentBioDraft] = useState(
    activeTalentProfile?.bio || ""
  );
  const [newPkgName, setNewPkgName] = useState("");
  const [newPkgPrice, setNewPkgPrice] = useState(2400000);
  const [newPkgDuration, setNewPkgDuration] = useState("2 Jam");
  const [pkgSavedNotice, setPkgSavedNotice] = useState(false);

  // EO Proposal Form state
  const [proposalBriefId, setProposalBriefId] = useState<string | null>(null);
  const [quotedBudget, setQuotedBudget] = useState(28000000);
  const [proposalNote, setProposalNote] = useState("");

  // EO Post Event / Open Gig Form state
  const [evTitle, setEvTitle] = useState("");
  const [evType, setEvType] = useState<EventType>("open_gig");
  const [evArea, setEvArea] = useState<BandungSpecificArea>(
    "Bandung Pusat & Braga"
  );
  const [evVenue, setEvVenue] = useState("");
  const [evDate, setEvDate] = useState("2027-02-20");
  const [evTime, setEvTime] = useState("19:30 WIB");
  const [evBudget, setEvBudget] = useState(2000000);
  const [evCategory, setEvCategory] = useState<TalentCategory>("Band");
  const [evDesc, setEvDesc] = useState("");
  const [eventPostedNotice, setEventPostedNotice] = useState<string | null>(
    null
  );

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "login") {
      const res = await loginWithEmail(authEmail, authPassword, authRole);
      setAuthFeedback(res.message);
    } else {
      const res = await registerAccount({
        email: authEmail,
        password: authPassword,
        fullName: authName,
        role: authRole,
        area: authArea,
        whatsapp: authWhatsapp,
      });
      setAuthFeedback(res.message);
    }
  };

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTalentProfile) return;
    const nextPackages = newPkgName.trim()
      ? [
          ...activeTalentProfile.packages,
          {
            name: newPkgName.trim(),
            price: Number(newPkgPrice) || 1500000,
            duration: newPkgDuration,
            includes: [
              "Penampilan profesional Bandung Raya",
              "Sound check 45 menit sebelum acara",
            ],
          },
        ]
      : activeTalentProfile.packages;

    updateTalentProfileAndPackages(
      activeTalentProfile.id,
      talentBioDraft || activeTalentProfile.bio,
      nextPackages
    );
    setNewPkgName("");
    setPkgSavedNotice(true);
    setTimeout(() => setPkgSavedNotice(false), 3000);
  };

  const handleSendProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalBriefId) return;
    submitBriefProposal({
      briefId: proposalBriefId,
      quotedBudget: Number(quotedBudget) || 20000000,
      proposalNote:
        proposalNote.trim() ||
        "Siap handle full produksi, tim lapangan Bandung, dan bundling talent dengan diskon 5%.",
    });
    setProposalBriefId(null);
    setProposalNote("");
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim() || !evVenue.trim()) return;
    const created = createEventOrGig({
      title: evTitle.trim(),
      type: evType,
      area: evArea,
      venue: evVenue.trim(),
      eventDate: evDate,
      eventTime: evTime,
      budget: Number(evBudget) || 0,
      description:
        evDesc.trim() || "Diposting langsung melalui Dashboard EO PanggungHub.",
      neededCategory: evType === "open_gig" ? evCategory : undefined,
    });
    setEvTitle("");
    setEvVenue("");
    setEvDesc("");
    setEventPostedNotice(
      `"${created.title}" berhasil terbit di halaman Explore!`
    );
    setTimeout(() => setEventPostedNotice(null), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F1F0F7] text-slate-900">
      {/* TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href={exploreHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Explore Bandung
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Mic2 className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-slate-900">
                  Dashboard Ekosistem PanggungHub
                </h1>
                <p className="text-[10px] font-medium text-slate-500">
                  Mode:{" "}
                  {mode === "supabase"
                    ? "Supabase Auth & PostgreSQL"
                    : "Demo Lokal Bandung Raya (Auto-Fallback)"}
                </p>
              </div>
            </div>
          </div>

          {/* Instant Role Switcher for Testing all 3 Roles */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-slate-500">
              Coba Role:
            </span>
            {(
              [
                { id: "client", label: "Klien" },
                { id: "talent", label: "Talent" },
                { id: "eo_wo", label: "EO & WO" },
              ] as const
            ).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => switchDemoRole(r.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  currentUser?.role === r.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                }`}
              >
                {r.label}
              </button>
            ))}

            {currentUser && (
              <button
                type="button"
                onClick={() => void logout()}
                className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6">
        {!currentUser ? (
          /* SUPABASE AUTH / DEMO LOGIN & REGISTER VIEW */
          <div className="mx-auto max-w-lg rounded-[28px] border border-white bg-white/95 p-6 shadow-xl sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {authTab === "login"
                    ? "Masuk ke PanggungHub Bandung"
                    : "Daftar Akun Baru"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Autentikasi Supabase Auth dengan fallback demo lokal otomatis.
                </p>
              </div>
              <div className="flex rounded-full bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAuthTab("login")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    authTab === "login"
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-500"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab("register")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    authTab === "register"
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-500"
                  }`}
                >
                  Register
                </button>
              </div>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Pilih Role Akun
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "client", label: "Klien" },
                      { id: "talent", label: "Talent" },
                      { id: "eo_wo", label: "EO & WO" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAuthRole(item.id)}
                      className={`rounded-xl border py-2 text-xs font-semibold cursor-pointer ${
                        authRole === item.id
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {authTab === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Nama Lengkap / Nama Band / Nama EO
                    </label>
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Domisili Bandung Raya
                      </label>
                      <select
                        value={authArea}
                        onChange={(e) =>
                          setAuthArea(e.target.value as BandungSpecificArea)
                        }
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                      >
                        {SPECIFIC_AREAS.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        WhatsApp
                      </label>
                      <input
                        type="text"
                        required
                        value={authWhatsapp}
                        onChange={(e) => setAuthWhatsapp(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              {authFeedback && (
                <p className="rounded-xl bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700">
                  {authFeedback}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                {authTab === "login" ? "Masuk Sekarang" : "Buat Akun"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Active User Profile Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[26px] border border-white bg-white/90 p-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-bold text-white">
                  {currentUser.full_name.charAt(0)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">
                      {currentUser.full_name}
                    </h2>
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-indigo-700">
                      {currentUser.role === "client"
                        ? "Dashboard Klien"
                        : currentUser.role === "talent"
                          ? "Dashboard Talent"
                          : "Dashboard EO & WO"}
                    </span>
                    {currentUser.is_verified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                    {currentUser.area} · {currentUser.email}
                  </p>
                </div>
              </div>

              {hqBackHref && (
                <Link
                  href={hqBackHref}
                  className="text-xs font-semibold text-slate-600 hover:text-indigo-700"
                >
                  ← Kembali ke DivergixStudio HQ
                </Link>
              )}
            </div>

            {/* ===============================================================
                ROLE 1: DASHBOARD KLIEN
               =============================================================== */}
            {currentUser.role === "client" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Booking Talent & Status Escrow */}
                <section className="space-y-4 rounded-[26px] border border-white bg-white/90 p-5 shadow-sm lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Status Booking Talent & Escrow
                      </h3>
                      <p className="text-xs text-slate-500">
                        Kelola pembayaran Rekber Aman (Menunggu → Escrow Ditahan
                        → Selesai).
                      </p>
                    </div>
                    <Link
                      href={exploreHref}
                      className="rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                    >
                      + Cari Talent
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {bookings.map((bk) => (
                      <div
                        key={bk.id}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={bk.talent_cover}
                              alt={bk.talent_name}
                              className="h-12 w-12 rounded-xl object-cover"
                            />
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">
                                {bk.talent_name}
                              </h4>
                              <p className="text-xs text-slate-600">
                                {bk.package_name}
                              </p>
                              <p className="mt-0.5 text-[11px] text-slate-500">
                                {bk.event_date} · {bk.venue_area}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                bk.escrow_status === "released"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : bk.escrow_status === "held"
                                    ? "bg-indigo-100 text-indigo-800"
                                    : bk.escrow_status === "pending"
                                      ? "bg-amber-100 text-amber-800"
                                      : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {bk.escrow_status === "released"
                                ? "Selesai (Dana Cair)"
                                : bk.escrow_status === "held"
                                  ? "Escrow Ditahan"
                                  : bk.escrow_status === "pending"
                                    ? "Menunggu Konfirmasi"
                                    : "Dibatalkan"}
                            </span>
                            <div className="mt-1 text-sm font-bold text-slate-900 tabular-nums">
                              {formatIDR(bk.total_amount)}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Termasuk biaya escrow 5% ({formatIDR(bk.platform_fee)})
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-slate-200/70 pt-3">
                          {bk.escrow_status === "pending" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateBookingEscrow(bk.id, "held")
                              }
                              className="rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                            >
                              Bayar & Tahan Escrow
                            </button>
                          )}
                          {bk.escrow_status === "held" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateBookingEscrow(bk.id, "released")
                              }
                              className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              Konfirmasi Selesai & Cairkan Dana
                            </button>
                          )}
                          {bk.escrow_status !== "released" &&
                            bk.escrow_status !== "cancelled" && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateBookingEscrow(bk.id, "cancelled")
                                }
                                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                              >
                                Batalkan
                              </button>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Event Brief Aktif & Proposal Masuk dari EO/WO */}
                <section className="space-y-4 rounded-[26px] border border-white bg-white/90 p-5 shadow-sm lg:col-span-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Event Brief Aktif & Proposal EO/WO
                    </h3>
                    <p className="text-xs text-slate-500">
                      Bandingkan penawaran dari partner EO/WO lokal Bandung.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {briefs.map((br) => {
                      const relatedProposals = proposals.filter(
                        (p) => p.brief_id === br.id
                      );
                      return (
                        <div
                          key={br.id}
                          className="rounded-2xl border border-slate-200/90 bg-white p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">
                                {br.event_type}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                {br.area} · {br.event_date} · {br.guest_count}{" "}
                                pax · {br.budget_range}
                              </p>
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                br.status === "awarded"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : br.status === "in_review"
                                    ? "bg-indigo-100 text-indigo-700"
                                    : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {br.status}
                            </span>
                          </div>

                          {br.include_talent_bundle && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                              <Sparkles className="h-3 w-3" />
                              Bundling Talent (-5%)
                            </span>
                          )}

                          {/* Proposal Masuk */}
                          <div className="space-y-2 border-t border-slate-100 pt-3">
                            <div className="text-[11px] font-semibold text-slate-600">
                              Proposal Masuk ({relatedProposals.length})
                            </div>
                            {relatedProposals.length === 0 ? (
                              <p className="text-xs text-slate-400">
                                Menunggu penawaran dari EO/WO Bandung...
                              </p>
                            ) : (
                              relatedProposals.map((pr) => (
                                <div
                                  key={pr.id}
                                  className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold text-slate-900">
                                      {pr.eo_name}
                                    </span>
                                    <span className="font-bold text-indigo-700 tabular-nums">
                                      {formatIDR(pr.quoted_budget)}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-slate-600">
                                    {pr.proposal_note}
                                  </p>
                                  <div className="mt-2 flex justify-end">
                                    {pr.status === "accepted" ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Proposal Terpilih
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          acceptProposal(pr.id, br.id)
                                        }
                                        className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                                      >
                                        Terima Proposal EO
                                      </button>
                                    )}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* ===============================================================
                ROLE 2: DASHBOARD TALENT
               =============================================================== */}
            {currentUser.role === "talent" && activeTalentProfile && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Orderan Masuk + Status Lamaran Open Gig */}
                <div className="space-y-6 lg:col-span-7">
                  <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900">
                      Orderan Booking Masuk
                    </h3>
                    <p className="text-xs text-slate-500">
                      Terima atau tolak jadwal panggung dengan jaminan Escrow.
                    </p>
                    <div className="mt-4 space-y-3">
                      {bookings.map((bk) => (
                        <div
                          key={bk.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div>
                            <div className="text-sm font-bold text-slate-900">
                              {bk.package_name}
                            </div>
                            <div className="text-xs text-slate-600">
                              Klien: {bk.client_name} · {bk.venue_area} ·{" "}
                              {bk.event_date}
                            </div>
                            <div className="mt-1 text-xs font-bold text-indigo-700">
                              Fee Talent: {formatIDR(bk.base_amount)}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {bk.escrow_status === "pending" ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBookingEscrow(bk.id, "held")
                                  }
                                  className="rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                                >
                                  Terima Order
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBookingEscrow(bk.id, "cancelled")
                                  }
                                  className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
                                >
                                  Tolak
                                </button>
                              </>
                            ) : (
                              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                                {bk.escrow_status === "released"
                                  ? "Dana Dicairkan"
                                  : bk.escrow_status === "held"
                                    ? "Escrow Aman · Siap Manggung"
                                    : "Ditolak / Batal"}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          Status Lamaran Open Gig
                        </h3>
                        <p className="text-xs text-slate-500">
                          Pantau respons kafe dan EO Bandung atas lamaran Anda.
                        </p>
                      </div>
                      <Link
                        href={exploreHref}
                        className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-200"
                      >
                        Cari Open Gig
                      </Link>
                    </div>
                    <div className="mt-4 space-y-3">
                      {gigApplications.map((app) => (
                        <div
                          key={app.id}
                          className="rounded-2xl border border-slate-200 bg-white p-4 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {app.event_title}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                app.status === "accepted"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : app.status === "shortlisted"
                                    ? "bg-indigo-100 text-indigo-700"
                                    : app.status === "rejected"
                                      ? "bg-rose-100 text-rose-700"
                                      : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {app.status}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-500">
                            {app.event_area} · {app.event_date} · Penawaran:{" "}
                            <strong className="text-slate-900">
                              {formatIDR(app.proposed_fee)}
                            </strong>
                          </p>
                          <p className="mt-2 text-slate-600">
                            “{app.pitch_message}”
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Kelola Profil & Paket Harga Talent */}
                <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm lg:col-span-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Kelola Profil & Paket Harga
                  </h3>
                  <p className="text-xs text-slate-500">
                    Perubahan langsung tampil di halaman Explore PanggungHub.
                  </p>

                  <form
                    onSubmit={handleAddPackage}
                    className="mt-4 space-y-4 text-xs"
                  >
                    <div>
                      <label className="block font-semibold text-slate-700">
                        Bio Singkat ({activeTalentProfile.stage_name})
                      </label>
                      <textarea
                        rows={3}
                        value={talentBioDraft}
                        onChange={(e) => setTalentBioDraft(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="font-semibold text-slate-700">
                        Paket Aktif ({activeTalentProfile.packages.length})
                      </div>
                      {activeTalentProfile.packages.map((p) => (
                        <div
                          key={p.name}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                        >
                          <div>
                            <div className="font-semibold text-slate-900">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {p.duration}
                            </div>
                          </div>
                          <span className="font-bold text-indigo-700">
                            {formatIDR(p.price)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-3.5 space-y-3">
                      <div className="font-semibold text-indigo-950">
                        + Tambah Paket Penampilan Baru
                      </div>
                      <input
                        type="text"
                        placeholder="Misal: Acoustic Sunset Lembang 2 Jam"
                        value={newPkgName}
                        onChange={(e) => setNewPkgName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:border-indigo-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={newPkgPrice}
                          onChange={(e) =>
                            setNewPkgPrice(Number(e.target.value))
                          }
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                        />
                        <input
                          type="text"
                          value={newPkgDuration}
                          onChange={(e) => setNewPkgDuration(e.target.value)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                        />
                      </div>
                    </div>

                    {pkgSavedNotice && (
                      <p className="rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-emerald-700">
                        Profil & daftar paket berhasil diperbarui!
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full bg-indigo-600 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                    >
                      Simpan Perubahan Profil & Paket
                    </button>
                  </form>
                </section>
              </div>
            )}

            {/* ===============================================================
                ROLE 3: DASHBOARD EO & WO
               =============================================================== */}
            {currentUser.role === "eo_wo" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Daftar Event Brief Klien + Kirim Proposal */}
                <div className="space-y-6 lg:col-span-7">
                  <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          Event Brief Masuk dari Klien Bandung
                        </h3>
                        <p className="text-xs text-slate-500">
                          Kirimkan proposal penawaran Anda langsung ke klien.
                        </p>
                      </div>
                      <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                        {briefs.length} Brief Aktif
                      </span>
                    </div>

                    <div className="mt-4 space-y-4">
                      {briefs.map((br) => (
                        <div
                          key={br.id}
                          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">
                                {br.event_type}
                              </h4>
                              <p className="text-xs text-slate-600">
                                Klien: {br.client_name} · {br.area} ·{" "}
                                {br.event_date} · {br.guest_count} pax
                              </p>
                            </div>
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                              {br.budget_range}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">{br.notes}</p>

                          {proposalBriefId === br.id ? (
                            <form
                              onSubmit={handleSendProposal}
                              className="space-y-2.5 rounded-xl border border-indigo-200 bg-white p-3"
                            >
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                <div>
                                  <label className="text-[11px] font-semibold text-slate-700">
                                    Penawaran Bujet (Rp)
                                  </label>
                                  <input
                                    type="number"
                                    required
                                    value={quotedBudget}
                                    onChange={(e) =>
                                      setQuotedBudget(Number(e.target.value))
                                    }
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="text-[11px] font-semibold text-slate-700">
                                    Catatan Proposal
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    placeholder="Termasuk tim WO, sound, & bundling talent..."
                                    value={proposalNote}
                                    onChange={(e) =>
                                      setProposalNote(e.target.value)
                                    }
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                                  />
                                </div>
                              </div>
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setProposalBriefId(null)}
                                  className="rounded-full border border-slate-200 px-3 py-1 text-xs cursor-pointer"
                                >
                                  Batal
                                </button>
                                <button
                                  type="submit"
                                  className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white cursor-pointer"
                                >
                                  <Send className="h-3 w-3" />
                                  Kirim Proposal
                                </button>
                              </div>
                            </form>
                          ) : (
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => setProposalBriefId(br.id)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                Kirim Proposal Penawaran
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Lamaran Talent ke Open Gig EO */}
                  <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900">
                      Lamaran Talent untuk Open Gig Anda
                    </h3>
                    <div className="mt-3 space-y-3">
                      {gigApplications.map((app) => (
                        <div
                          key={app.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs"
                        >
                          <div className="max-w-md">
                            <div className="font-bold text-slate-900">
                              {app.talent_name} → {app.event_title}
                            </div>
                            <p className="mt-0.5 text-slate-600">
                              “{app.pitch_message}”
                            </p>
                            <div className="mt-1 font-semibold text-indigo-700">
                              Penawaran: {formatIDR(app.proposed_fee)}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateGigApplicationStatus(
                                  app.id,
                                  "shortlisted"
                                )
                              }
                              className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 cursor-pointer"
                            >
                              Shortlist
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateGigApplicationStatus(app.id, "accepted")
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 font-semibold text-white cursor-pointer"
                            >
                              <UserCheck className="h-3 w-3" />
                              Terima
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Form Posting Acara Publik atau Open Gig Baru */}
                <section className="rounded-[26px] border border-white bg-white/90 p-5 shadow-sm lg:col-span-5">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-indigo-600" />
                    <h3 className="text-base font-bold text-slate-900">
                      Posting Acara Publik / Open Gig Baru
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Langsung tampil di tab List Event & Open Gig halaman utama.
                  </p>

                  <form
                    onSubmit={handleCreateEvent}
                    className="mt-4 space-y-3.5 text-xs"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setEvType("open_gig")}
                        className={`rounded-xl border py-2 font-semibold cursor-pointer ${
                          evType === "open_gig"
                            ? "border-amber-500 bg-amber-50 text-amber-900"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        Open Gig (Cari Talent)
                      </button>
                      <button
                        type="button"
                        onClick={() => setEvType("public_event")}
                        className={`rounded-xl border py-2 font-semibold cursor-pointer ${
                          evType === "public_event"
                            ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        Acara Publik
                      </button>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700">
                        Judul Acara / Lowongan Gig
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Misal: Dicari Band Akustik Malam Minggu Dago"
                        value={evTitle}
                        onChange={(e) => setEvTitle(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-slate-700">
                          Area Bandung
                        </label>
                        <select
                          value={evArea}
                          onChange={(e) =>
                            setEvArea(e.target.value as BandungSpecificArea)
                          }
                          className="mt-1 w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none"
                        >
                          {SPECIFIC_AREAS.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700">
                          Nama Venue / Kafe
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Kopi Dago Terrace"
                          value={evVenue}
                          onChange={(e) => setEvVenue(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-slate-700">
                          Tanggal
                        </label>
                        <input
                          type="date"
                          required
                          value={evDate}
                          onChange={(e) => setEvDate(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700">
                          Jam Mulai
                        </label>
                        <input
                          type="text"
                          value={evTime}
                          onChange={(e) => setEvTime(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-slate-700">
                          {evType === "open_gig"
                            ? "Bujet Talent (Rp)"
                            : "HTM Tiket (0 = Gratis)"}
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={50000}
                          value={evBudget}
                          onChange={(e) => setEvBudget(Number(e.target.value))}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
                        />
                      </div>
                      {evType === "open_gig" && (
                        <div>
                          <label className="block font-semibold text-slate-700">
                            Kategori Dibutuhkan
                          </label>
                          <select
                            value={evCategory}
                            onChange={(e) =>
                              setEvCategory(e.target.value as TalentCategory)
                            }
                            className="mt-1 w-full rounded-xl border border-slate-200 px-2.5 py-2 outline-none"
                          >
                            {TALENT_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700">
                        Deskripsi Singkat
                      </label>
                      <textarea
                        rows={3}
                        value={evDesc}
                        onChange={(e) => setEvDesc(e.target.value)}
                        placeholder="Jelaskan durasi manggung, fasilitas sound system, atau tema acara..."
                        className="mt-1 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-indigo-500"
                      />
                    </div>

                    {eventPostedNotice && (
                      <p className="rounded-xl bg-emerald-50 px-3 py-2 font-semibold text-emerald-700">
                        {eventPostedNotice}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 py-2.5 text-xs font-semibold text-white shadow-md hover:from-indigo-700 hover:to-violet-700 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      Terbitkan Sekarang
                    </button>
                  </form>
                </section>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
