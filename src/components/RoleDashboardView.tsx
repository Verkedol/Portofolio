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
  Plus,
  Send,
  ShieldCheck,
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

  const activeTalentProfile = useMemo(
    () => talents.find((t) => t.profile_id === currentUser?.id) || talents[0],
    [talents, currentUser]
  );
  const [talentBioDraft, setTalentBioDraft] = useState(
    activeTalentProfile?.bio || ""
  );
  const [newPkgName, setNewPkgName] = useState("");
  const [newPkgPrice, setNewPkgPrice] = useState(2400000);
  const [newPkgDuration, setNewPkgDuration] = useState("2 Jam");
  const [pkgSavedNotice, setPkgSavedNotice] = useState(false);

  const [proposalBriefId, setProposalBriefId] = useState<string | null>(null);
  const [quotedBudget, setQuotedBudget] = useState(28000000);
  const [proposalNote, setProposalNote] = useState("");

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
        evDesc.trim() || "Diposting melalui Dashboard EO PanggungHub.",
      neededCategory: evType === "open_gig" ? evCategory : undefined,
    });
    setEvTitle("");
    setEvVenue("");
    setEvDesc("");
    setEventPostedNotice(
      `"${created.title}" berhasil terbit di halaman Explore.`
    );
    setTimeout(() => setEventPostedNotice(null), 4000);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#3A3028] text-[#F6F4F0]">
      {/* Matching Warm Lounge Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover brightness-[0.58] saturate-[0.78] blur-[8px]"
        />
        <div className="absolute inset-0 bg-[#251F1A]/65" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 py-6 sm:px-6">
        <div className="rounded-[28px] border border-white/20 bg-[#4A4038]/58 p-5 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl sm:p-6">
          {/* Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
            <div className="flex items-center gap-3">
              <Link
                href={exploreHref}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/16 bg-black/22 px-3.5 text-[11.5px] text-white/85 transition-colors hover:bg-white/15"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Explore Bandung
              </Link>
              <div>
                <h1 className="text-[14px] font-medium text-white">
                  Dashboard PanggungHub
                </h1>
                <p className="text-[10.5px] text-white/50">
                  {mode === "supabase"
                    ? "Supabase Auth & PostgreSQL Live"
                    : "Mode Demo Lokal Bandung Raya"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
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
                  className={`rounded-full px-3.5 py-1.5 text-[11.5px] transition-all cursor-pointer ${
                    currentUser?.role === r.id
                      ? "bg-white font-medium text-[#151210]"
                      : "border border-white/14 bg-white/8 text-white/75 hover:bg-white/16"
                  }`}
                >
                  {r.label}
                </button>
              ))}

              {currentUser && (
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-black/25 px-3 py-1.5 text-[11px] text-white/70 hover:text-white cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Keluar
                </button>
              )}
            </div>
          </header>

          <div className="mt-6">
            {!currentUser ? (
              <div className="mx-auto max-w-md rounded-[22px] border border-white/15 bg-[#1B1714]/82 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-medium text-white">
                    {authTab === "login" ? "Masuk Akun" : "Daftar Akun"}
                  </h2>
                  <div className="flex rounded-full border border-white/12 bg-black/30 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setAuthTab("login")}
                      className={`rounded-full px-3 py-1 cursor-pointer ${
                        authTab === "login"
                          ? "bg-white font-medium text-[#151210]"
                          : "text-white/60"
                      }`}
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthTab("register")}
                      className={`rounded-full px-3 py-1 cursor-pointer ${
                        authTab === "register"
                          ? "bg-white font-medium text-[#151210]"
                          : "text-white/60"
                      }`}
                    >
                      Register
                    </button>
                  </div>
                </div>

                <form
                  onSubmit={handleAuthSubmit}
                  className="mt-5 space-y-3.5 text-[12px]"
                >
                  <div className="grid grid-cols-3 gap-2">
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
                        className={`rounded-xl border py-2 cursor-pointer ${
                          authRole === item.id
                            ? "border-white bg-white/14 font-medium text-white"
                            : "border-white/12 text-white/60"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {authTab === "register" && (
                    <>
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap / Band / EO"
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={authArea}
                          onChange={(e) =>
                            setAuthArea(e.target.value as BandungSpecificArea)
                          }
                          className="rounded-xl border border-white/14 bg-white/6 px-3 py-2.5 text-white outline-none"
                        >
                          {SPECIFIC_AREAS.map((a) => (
                            <option key={a} value={a} className="bg-[#1F1A17]">
                              {a}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          required
                          value={authWhatsapp}
                          onChange={(e) => setAuthWhatsapp(e.target.value)}
                          className="rounded-xl border border-white/14 bg-white/6 px-3 py-2.5 text-white outline-none"
                        />
                      </div>
                    </>
                  )}

                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none"
                  />
                  <input
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2.5 text-white outline-none"
                  />

                  {authFeedback && (
                    <p className="rounded-xl bg-white/10 px-3 py-2 text-[11px] text-emerald-300">
                      {authFeedback}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 font-medium text-[#151210] cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" />
                    {authTab === "login" ? "Masuk Sekarang" : "Buat Akun"}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Active Profile Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-white/14 bg-[#1A1614]/75 p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-500/85 text-[15px] font-medium text-white">
                      {currentUser.full_name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-[15px] font-medium text-white">
                          {currentUser.full_name}
                        </h2>
                        <span className="rounded-full border border-white/16 bg-white/10 px-2.5 py-0.5 text-[10px] text-white/85">
                          {currentUser.role === "client"
                            ? "Klien"
                            : currentUser.role === "talent"
                              ? "Talent"
                              : "EO & WO"}
                        </span>
                        {currentUser.is_verified && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-950/60 px-2 py-0.5 text-[10px] text-emerald-300">
                            <ShieldCheck className="h-3 w-3" />
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/50">
                        <MapPin className="h-3 w-3" />
                        {currentUser.area} · {currentUser.email}
                      </p>
                    </div>
                  </div>

                  {hqBackHref && (
                    <Link
                      href={hqBackHref}
                      className="text-[11px] text-white/60 hover:text-white"
                    >
                      ← DivergixStudio HQ
                    </Link>
                  )}
                </div>

                {/* ROLE 1: KLIEN */}
                {currentUser.role === "client" && (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <section className="space-y-3.5 rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5 lg:col-span-7">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-[14px] font-medium text-white">
                            Booking Talent & Status Escrow
                          </h3>
                          <p className="text-[11px] text-white/50">
                            Kelola pembayaran Rekber Aman 5%.
                          </p>
                        </div>
                        <Link
                          href={exploreHref}
                          className="rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[11px] text-white hover:bg-white/18"
                        >
                          + Cari Talent
                        </Link>
                      </div>

                      <div className="space-y-3">
                        {bookings.map((bk) => (
                          <div
                            key={bk.id}
                            className="rounded-[16px] border border-white/12 bg-white/5 p-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={bk.talent_cover}
                                  alt={bk.talent_name}
                                  className="h-11 w-11 rounded-xl object-cover object-top"
                                />
                                <div>
                                  <h4 className="text-[13px] font-medium text-white">
                                    {bk.talent_name}
                                  </h4>
                                  <p className="text-[11px] text-white/65">
                                    {bk.package_name}
                                  </p>
                                  <p className="text-[10.5px] text-white/45">
                                    {bk.event_date} · {bk.venue_area}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                                    bk.escrow_status === "released"
                                      ? "bg-emerald-950/80 text-emerald-300 border border-emerald-400/25"
                                      : bk.escrow_status === "held"
                                        ? "bg-white/14 text-white border border-white/20"
                                        : "bg-amber-950/70 text-amber-200 border border-amber-300/25"
                                  }`}
                                >
                                  {bk.escrow_status === "released"
                                    ? "Selesai · Cair"
                                    : bk.escrow_status === "held"
                                      ? "Escrow Ditahan"
                                      : bk.escrow_status === "pending"
                                        ? "Menunggu"
                                        : "Dibatalkan"}
                                </span>
                                <div className="mt-1 text-[13px] font-medium tabular-nums text-white">
                                  {formatIDR(bk.total_amount)}
                                </div>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap justify-end gap-2 border-t border-white/10 pt-3">
                              {bk.escrow_status === "pending" && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateBookingEscrow(bk.id, "held")
                                  }
                                  className="rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#151210] cursor-pointer"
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
                                  className="rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#151210] cursor-pointer"
                                >
                                  Selesai & Cairkan Dana
                                </button>
                              )}
                              {bk.escrow_status !== "released" &&
                                bk.escrow_status !== "cancelled" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateBookingEscrow(bk.id, "cancelled")
                                    }
                                    className="rounded-full border border-white/16 px-3 py-1 text-[11px] text-white/65 hover:text-white cursor-pointer"
                                  >
                                    Batalkan
                                  </button>
                                )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3.5 rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5 lg:col-span-5">
                      <div>
                        <h3 className="text-[14px] font-medium text-white">
                          Event Brief & Proposal EO/WO
                        </h3>
                        <p className="text-[11px] text-white/50">
                          Proposal masuk dari partner Bandung Raya.
                        </p>
                      </div>

                      <div className="space-y-3">
                        {briefs.map((br) => {
                          const related = proposals.filter(
                            (p) => p.brief_id === br.id
                          );
                          return (
                            <div
                              key={br.id}
                              className="space-y-2.5 rounded-[16px] border border-white/12 bg-white/5 p-4 text-[11.5px]"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="text-[13px] font-medium text-white">
                                    {br.event_type}
                                  </h4>
                                  <p className="text-[10.5px] text-white/50">
                                    {br.area} · {br.event_date} ·{" "}
                                    {br.guest_count} pax
                                  </p>
                                </div>
                                <span className="rounded-full border border-white/14 bg-white/8 px-2 py-0.5 text-[10px] uppercase text-white/75">
                                  {br.status}
                                </span>
                              </div>

                              <div className="space-y-2 border-t border-white/10 pt-2.5">
                                {related.length === 0 ? (
                                  <p className="text-[11px] text-white/45">
                                    Menunggu penawaran EO/WO...
                                  </p>
                                ) : (
                                  related.map((pr) => (
                                    <div
                                      key={pr.id}
                                      className="rounded-xl border border-white/12 bg-black/28 p-3"
                                    >
                                      <div className="flex justify-between gap-2">
                                        <span className="font-medium text-white">
                                          {pr.eo_name}
                                        </span>
                                        <span className="tabular-nums text-white">
                                          {formatIDR(pr.quoted_budget)}
                                        </span>
                                      </div>
                                      <p className="mt-1 text-[11px] text-white/60">
                                        {pr.proposal_note}
                                      </p>
                                      <div className="mt-2 flex justify-end">
                                        {pr.status === "accepted" ? (
                                          <span className="inline-flex items-center gap-1 text-[10.5px] text-emerald-300">
                                            <CheckCircle2 className="h-3 w-3" />
                                            Terpilih
                                          </span>
                                        ) : (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              acceptProposal(pr.id, br.id)
                                            }
                                            className="rounded-full bg-white px-3 py-1 text-[10.5px] font-medium text-[#151210] cursor-pointer"
                                          >
                                            Terima Proposal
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

                {/* ROLE 2: TALENT */}
                {currentUser.role === "talent" && activeTalentProfile && (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-7">
                      <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5">
                        <h3 className="text-[14px] font-medium text-white">
                          Orderan Booking Masuk
                        </h3>
                        <div className="mt-3.5 space-y-3">
                          {bookings.map((bk) => (
                            <div
                              key={bk.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/12 bg-white/5 p-4 text-[12px]"
                            >
                              <div>
                                <div className="font-medium text-white">
                                  {bk.package_name}
                                </div>
                                <div className="text-[11px] text-white/55">
                                  {bk.client_name} · {bk.venue_area} ·{" "}
                                  {bk.event_date}
                                </div>
                                <div className="mt-1 text-white/90 tabular-nums">
                                  Fee: {formatIDR(bk.base_amount)}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                {bk.escrow_status === "pending" ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateBookingEscrow(bk.id, "held")
                                      }
                                      className="rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#151210] cursor-pointer"
                                    >
                                      Terima
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateBookingEscrow(bk.id, "cancelled")
                                      }
                                      className="rounded-full border border-white/16 px-3 py-1 text-[11px] text-white/70 cursor-pointer"
                                    >
                                      Tolak
                                    </button>
                                  </>
                                ) : (
                                  <span className="rounded-full border border-emerald-400/25 bg-emerald-950/60 px-3 py-1 text-[10.5px] text-emerald-300">
                                    {bk.escrow_status === "released"
                                      ? "Dana Cair"
                                      : bk.escrow_status === "held"
                                        ? "Escrow Aman"
                                        : "Dibatalkan"}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5">
                        <h3 className="text-[14px] font-medium text-white">
                          Status Lamaran Open Gig
                        </h3>
                        <div className="mt-3.5 space-y-3">
                          {gigApplications.map((app) => (
                            <div
                              key={app.id}
                              className="rounded-[16px] border border-white/12 bg-white/5 p-4 text-[11.5px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-medium text-white">
                                  {app.event_title}
                                </span>
                                <span className="rounded-full border border-white/16 bg-white/10 px-2.5 py-0.5 text-[10px] uppercase text-white/85">
                                  {app.status}
                                </span>
                              </div>
                              <p className="mt-1 text-white/50">
                                {app.event_area} · {app.event_date} ·{" "}
                                {formatIDR(app.proposed_fee)}
                              </p>
                              <p className="mt-1.5 text-white/70">
                                “{app.pitch_message}”
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5 lg:col-span-5">
                      <h3 className="text-[14px] font-medium text-white">
                        Profil & Paket Harga
                      </h3>
                      <form
                        onSubmit={handleAddPackage}
                        className="mt-4 space-y-3.5 text-[12px]"
                      >
                        <textarea
                          rows={3}
                          value={talentBioDraft}
                          onChange={(e) => setTalentBioDraft(e.target.value)}
                          className="w-full rounded-xl border border-white/14 bg-white/6 p-3 text-white outline-none"
                        />
                        <div className="space-y-2">
                          {activeTalentProfile.packages.map((p) => (
                            <div
                              key={p.name}
                              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3 py-2"
                            >
                              <span className="text-white/85">{p.name}</span>
                              <span className="tabular-nums text-white">
                                {formatIDR(p.price)}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2 rounded-xl border border-white/12 bg-white/5 p-3">
                          <input
                            type="text"
                            placeholder="Nama paket baru..."
                            value={newPkgName}
                            onChange={(e) => setNewPkgName(e.target.value)}
                            className="w-full rounded-lg border border-white/14 bg-black/25 px-3 py-2 text-white outline-none"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="number"
                              value={newPkgPrice}
                              onChange={(e) =>
                                setNewPkgPrice(Number(e.target.value))
                              }
                              className="rounded-lg border border-white/14 bg-black/25 px-3 py-2 text-white outline-none"
                            />
                            <input
                              type="text"
                              value={newPkgDuration}
                              onChange={(e) =>
                                setNewPkgDuration(e.target.value)
                              }
                              className="rounded-lg border border-white/14 bg-black/25 px-3 py-2 text-white outline-none"
                            />
                          </div>
                        </div>
                        {pkgSavedNotice && (
                          <p className="text-[11px] text-emerald-300">
                            Paket & bio berhasil diperbarui.
                          </p>
                        )}
                        <button
                          type="submit"
                          className="w-full rounded-full bg-white py-2.5 font-medium text-[#151210] cursor-pointer"
                        >
                          Simpan Perubahan
                        </button>
                      </form>
                    </section>
                  </div>
                )}

                {/* ROLE 3: EO & WO */}
                {currentUser.role === "eo_wo" && (
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-7">
                      <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5">
                        <h3 className="text-[14px] font-medium text-white">
                          Event Brief Masuk dari Klien
                        </h3>
                        <div className="mt-3.5 space-y-3">
                          {briefs.map((br) => (
                            <div
                              key={br.id}
                              className="space-y-2.5 rounded-[16px] border border-white/12 bg-white/5 p-4 text-[12px]"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="font-medium text-white">
                                    {br.event_type}
                                  </h4>
                                  <p className="text-[11px] text-white/55">
                                    {br.client_name} · {br.area} ·{" "}
                                    {br.event_date} · {br.guest_count} pax
                                  </p>
                                </div>
                                <span className="rounded-full border border-amber-300/25 bg-amber-950/60 px-2.5 py-0.5 text-[10.5px] text-amber-200">
                                  {br.budget_range}
                                </span>
                              </div>
                              <p className="text-[11.5px] text-white/65">
                                {br.notes}
                              </p>

                              {proposalBriefId === br.id ? (
                                <form
                                  onSubmit={handleSendProposal}
                                  className="space-y-2 rounded-xl border border-white/16 bg-black/30 p-3"
                                >
                                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    <input
                                      type="number"
                                      required
                                      value={quotedBudget}
                                      onChange={(e) =>
                                        setQuotedBudget(Number(e.target.value))
                                      }
                                      className="rounded-lg border border-white/14 bg-white/6 px-3 py-1.5 text-white outline-none"
                                    />
                                    <input
                                      type="text"
                                      required
                                      placeholder="Ringkasan penawaran..."
                                      value={proposalNote}
                                      onChange={(e) =>
                                        setProposalNote(e.target.value)
                                      }
                                      className="rounded-lg border border-white/14 bg-white/6 px-3 py-1.5 text-white outline-none"
                                    />
                                  </div>
                                  <div className="flex justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setProposalBriefId(null)}
                                      className="rounded-full border border-white/14 px-3 py-1 text-[11px] text-white/70 cursor-pointer"
                                    >
                                      Batal
                                    </button>
                                    <button
                                      type="submit"
                                      className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#151210] cursor-pointer"
                                    >
                                      <Send className="h-3 w-3" />
                                      Kirim
                                    </button>
                                  </div>
                                </form>
                              ) : (
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => setProposalBriefId(br.id)}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#151210] cursor-pointer"
                                  >
                                    <FileText className="h-3.5 w-3.5" />
                                    Kirim Proposal
                                  </button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>

                      <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5">
                        <h3 className="text-[14px] font-medium text-white">
                          Lamaran Talent untuk Open Gig
                        </h3>
                        <div className="mt-3 space-y-3">
                          {gigApplications.map((app) => (
                            <div
                              key={app.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-white/12 bg-white/5 p-4 text-[11.5px]"
                            >
                              <div className="max-w-md">
                                <div className="font-medium text-white">
                                  {app.talent_name} → {app.event_title}
                                </div>
                                <p className="mt-0.5 text-white/60">
                                  “{app.pitch_message}”
                                </p>
                                <div className="mt-1 tabular-nums text-white/85">
                                  {formatIDR(app.proposed_fee)}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateGigApplicationStatus(
                                      app.id,
                                      "shortlisted"
                                    )
                                  }
                                  className="rounded-full border border-white/18 bg-white/8 px-3 py-1 text-white/85 cursor-pointer"
                                >
                                  Shortlist
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateGigApplicationStatus(
                                      app.id,
                                      "accepted"
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-medium text-[#151210] cursor-pointer"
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

                    <section className="rounded-[20px] border border-white/14 bg-[#1A1614]/78 p-5 lg:col-span-5">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-white/75" />
                        <h3 className="text-[14px] font-medium text-white">
                          Posting Acara / Open Gig Baru
                        </h3>
                      </div>

                      <form
                        onSubmit={handleCreateEvent}
                        className="mt-4 space-y-3 text-[12px]"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setEvType("open_gig")}
                            className={`rounded-xl border py-2 cursor-pointer ${
                              evType === "open_gig"
                                ? "border-white bg-white font-medium text-[#151210]"
                                : "border-white/14 text-white/70"
                            }`}
                          >
                            Open Gig
                          </button>
                          <button
                            type="button"
                            onClick={() => setEvType("public_event")}
                            className={`rounded-xl border py-2 cursor-pointer ${
                              evType === "public_event"
                                ? "border-white bg-white font-medium text-[#151210]"
                                : "border-white/14 text-white/70"
                            }`}
                          >
                            Acara Publik
                          </button>
                        </div>

                        <input
                          type="text"
                          required
                          placeholder="Judul Acara / Lowongan Gig"
                          value={evTitle}
                          onChange={(e) => setEvTitle(e.target.value)}
                          className="w-full rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-white outline-none"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={evArea}
                            onChange={(e) =>
                              setEvArea(e.target.value as BandungSpecificArea)
                            }
                            className="rounded-xl border border-white/14 bg-white/6 px-2.5 py-2 text-white outline-none"
                          >
                            {SPECIFIC_AREAS.map((a) => (
                              <option key={a} value={a} className="bg-[#1F1A17]">
                                {a}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            required
                            placeholder="Nama Venue"
                            value={evVenue}
                            onChange={(e) => setEvVenue(e.target.value)}
                            className="rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-white outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            required
                            value={evDate}
                            onChange={(e) => setEvDate(e.target.value)}
                            className="rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-white outline-none"
                          />
                          <input
                            type="text"
                            value={evTime}
                            onChange={(e) => setEvTime(e.target.value)}
                            className="rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-white outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            min={0}
                            step={50000}
                            value={evBudget}
                            onChange={(e) =>
                              setEvBudget(Number(e.target.value))
                            }
                            className="rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-white outline-none"
                          />
                          {evType === "open_gig" && (
                            <select
                              value={evCategory}
                              onChange={(e) =>
                                setEvCategory(e.target.value as TalentCategory)
                              }
                              className="rounded-xl border border-white/14 bg-white/6 px-2.5 py-2 text-white outline-none"
                            >
                              {TALENT_CATEGORIES.map((c) => (
                                <option
                                  key={c}
                                  value={c}
                                  className="bg-[#1F1A17]"
                                >
                                  {c}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>

                        <textarea
                          rows={3}
                          placeholder="Deskripsi singkat acara / kebutuhan panggung..."
                          value={evDesc}
                          onChange={(e) => setEvDesc(e.target.value)}
                          className="w-full rounded-xl border border-white/14 bg-white/6 p-3 text-white outline-none"
                        />

                        {eventPostedNotice && (
                          <p className="text-[11px] text-emerald-300">
                            {eventPostedNotice}
                          </p>
                        )}

                        <button
                          type="submit"
                          className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white py-2.5 font-medium text-[#151210] cursor-pointer"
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
      </div>
    </div>
  );
}
