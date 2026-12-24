"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Music2,
  Play,
  Plus,
  ShieldCheck,
  Star,
  User,
  Users,
  X,
} from "lucide-react";
import {
  BANDUNG_AREAS,
  type BandungSpecificArea,
  type MediaCatalogItem,
} from "@/types/panggunghub";
import {
  detectAndBuildEmbed,
  getPlatformLabel,
  type MediaPlatform,
} from "@/lib/mediaEmbed";
import { formatIDR, formatShortIDR } from "@/data/bandungMockData";
import { usePanggungHub } from "@/lib/panggunghubStore";

interface TalentProfilePageViewProps {
  slug: string;
  exploreHref?: string;
  dashboardHref?: string;
  talentBasePath?: string;
  hqBackHref?: string;
}

const SPECIFIC_AREAS = BANDUNG_AREAS.slice(1) as BandungSpecificArea[];

function SocialBrandIcon({
  network,
}: {
  network: "instagram" | "tiktok" | "youtube" | "facebook";
}) {
  if (network === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (network === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    );
  }
  if (network === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.01 3.01 0 0 0 2.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function TalentProfilePageView({
  slug,
  exploreHref = "/",
  dashboardHref = "/dashboard",
  talentBasePath = "/talent",
  hqBackHref,
}: TalentProfilePageViewProps) {
  const {
    talents,
    savedIds,
    toggleSaved,
    createBooking,
    addTalentMediaItem,
  } = usePanggungHub();

  const talent = useMemo(
    () =>
      talents.find((t) => t.slug === slug || t.id === slug) || talents[0],
    [talents, slug]
  );

  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const [eventDate, setEventDate] = useState("2027-02-14");
  const [venueArea, setVenueArea] = useState<BandungSpecificArea>(
    talent?.area || "Bandung Pusat & Braga"
  );
  const [notes, setNotes] = useState("");
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  // Catalog Media state
  const [platformFilter, setPlatformFilter] = useState<"all" | MediaPlatform>(
    "all"
  );
  const [activeMediaId, setActiveMediaId] = useState<string>(
    talent?.media_catalog[0]?.id || ""
  );
  const [liveEmbedLoaded, setLiveEmbedLoaded] = useState<boolean>(true);
  const [addMediaOpen, setAddMediaOpen] = useState(false);
  const [newMediaUrl, setNewMediaUrl] = useState("");
  const [newMediaTitle, setNewMediaTitle] = useState("");
  const [newMediaVenue, setNewMediaVenue] = useState("Bandung Raya Live");
  const [mediaError, setMediaError] = useState<string | null>(null);

  const filteredCatalog = useMemo(() => {
    if (!talent) return [];
    if (platformFilter === "all") return talent.media_catalog;
    return talent.media_catalog.filter((m) => m.platform === platformFilter);
  }, [talent, platformFilter]);

  const activeMedia: MediaCatalogItem | undefined = useMemo(() => {
    if (!talent) return undefined;
    return (
      talent.media_catalog.find((m) => m.id === activeMediaId) ||
      filteredCatalog[0] ||
      talent.media_catalog[0]
    );
  }, [talent, activeMediaId, filteredCatalog]);

  const activePackage =
    talent?.packages[selectedPkgIndex] || talent?.packages[0];
  const baseAmount = activePackage?.price || talent?.base_price || 0;
  const platformFee = Math.round(baseAmount * 0.05);
  const totalAmount = baseAmount + platformFee;
  const isSaved = talent ? savedIds.includes(talent.id) : false;

  if (!talent || !activePackage) return null;

  const handleSelectMedia = (item: MediaCatalogItem) => {
    setActiveMediaId(item.id);
    // Auto-load YouTube directly; let user click to load third-party TikTok/IG iframe cleanly
    setLiveEmbedLoaded(item.platform === "youtube");
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = detectAndBuildEmbed(newMediaUrl);
    if (!parsed) {
      setMediaError(
        "URL tidak dikenali. Gunakan link YouTube (watch/youtu.be/shorts), TikTok (/video/...), atau Instagram (/reel/... atau /p/...)."
      );
      return;
    }

    const item: MediaCatalogItem = {
      id: `m-custom-${Date.now()}`,
      title:
        newMediaTitle.trim() ||
        `Klip ${getPlatformLabel(parsed.platform)} — ${talent.stage_name}`,
      platform: parsed.platform,
      source_url: parsed.sourceUrl,
      embed_url: parsed.embedUrl,
      thumbnail: talent.cover_image,
      venue_note: newMediaVenue.trim() || talent.area,
      duration: parsed.isVertical ? "00:59" : "04:00",
      is_vertical: parsed.isVertical,
    };

    addTalentMediaItem(talent.id, item);
    setActiveMediaId(item.id);
    setLiveEmbedLoaded(true);
    setNewMediaUrl("");
    setNewMediaTitle("");
    setMediaError(null);
    setAddMediaOpen(false);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const record = createBooking({
      talent,
      packageName: activePackage.name,
      baseAmount,
      eventDate,
      venueArea,
      notes: notes.trim() || `Booking via profil ${talent.stage_name}.`,
    });
    setConfirmedId(record.id);
  };

  const socialEntries = (
    [
      { key: "instagram", label: "Instagram", data: talent.social_links.instagram },
      { key: "tiktok", label: "TikTok", data: talent.social_links.tiktok },
      { key: "youtube", label: "YouTube", data: talent.social_links.youtube },
      { key: "facebook", label: "Facebook", data: talent.social_links.facebook },
    ] as const
  ).filter((entry) => Boolean(entry.data));

  const otherTalents = talents.filter((t) => t.id !== talent.id).slice(0, 4);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#3A3028] text-[#F6F4F0] selection:bg-white selection:text-[#1A1613]">
      {/* MATCHING PAGETURN WARM LOUNGE BACKDROP */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover brightness-[0.62] saturate-[0.8] blur-[7px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 10%, rgba(214,195,172,0.22), transparent 50%), linear-gradient(180deg, rgba(42,35,30,0.48) 0%, rgba(28,23,20,0.72) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-3 py-4 sm:px-6 sm:py-6">
        {/* TOP SPATIAL CHROME BAR */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <Link
              href={exploreHref}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/18 bg-[#473D35]/60 px-3.5 text-[11.5px] text-white/90 backdrop-blur-xl transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Explore</span>
            </Link>
            {hqBackHref && (
              <Link
                href={hqBackHref}
                className="hidden h-8 items-center rounded-full border border-white/14 bg-black/25 px-3 text-[11px] text-white/65 backdrop-blur-xl hover:text-white sm:inline-flex"
              >
                Divergix HQ
              </Link>
            )}
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/18 bg-[#473D35]/55 px-4 py-1.5 text-[11px] text-white/80 backdrop-blur-xl md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>panggunghub.bandung/talent/{talent.slug}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSaved(talent.id)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-[11px] backdrop-blur-xl transition-colors cursor-pointer ${
                isSaved
                  ? "border-white bg-white font-medium text-[#151210]"
                  : "border-white/18 bg-[#473D35]/55 text-white/85 hover:bg-white/15"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
              <span>{isSaved ? "Tersimpan" : "Simpan"}</span>
            </button>
            <Link
              href={dashboardHref}
              className="inline-flex h-8 items-center rounded-full border border-white/18 bg-[#473D35]/55 px-3.5 text-[11px] text-white/85 backdrop-blur-xl hover:bg-white/15"
            >
              Dashboard
            </Link>
          </div>
        </div>

        {/* MAIN FROSTED GLASS FULL-PAGE PROFILE SHELL */}
        <div className="overflow-hidden rounded-[28px] border border-white/20 bg-[#4A4038]/58 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl">
          {/* HERO COVER BANNER + IDENTITY + 4 SOCIAL MEDIA LINKS */}
          <section className="relative border-b border-white/12">
            <div className="relative h-52 w-full overflow-hidden sm:h-64">
              <img
                src={talent.banner_image}
                alt={talent.stage_name}
                className="h-full w-full object-cover brightness-[0.55] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241F1B] via-[#241F1B]/45 to-black/25" />

              {/* Top-left Profile Type Pill: Personal vs Band */}
              <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2 sm:left-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-black/45 px-3 py-1 text-[11px] text-white backdrop-blur-md">
                  {talent.entity_type === "band" ? (
                    <Users className="h-3.5 w-3.5 text-amber-300" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-amber-300" />
                  )}
                  {talent.entity_type === "band"
                    ? `Profil Band (${talent.members?.length || 3} Personel)`
                    : "Profil Personal / Soloist"}
                </span>
                {talent.is_verified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3 py-1 text-[11px] text-emerald-300 backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Bandung Talent
                  </span>
                )}
              </div>
            </div>

            {/* Identity Row overlapping banner bottom */}
            <div className="relative bg-[#241F1B]/92 px-5 pb-6 pt-0 sm:px-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                  <div className="-mt-16 h-32 w-28 shrink-0 overflow-hidden rounded-[18px] border-2 border-white/25 bg-[#161311] shadow-2xl sm:h-36 sm:w-32">
                    <img
                      src={talent.cover_image}
                      alt={talent.stage_name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                        {talent.stage_name}
                      </h1>
                    </div>
                    <p className="mt-1 text-[12.5px] text-white/70">
                      {talent.tagline}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-white/60">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-amber-300/85" />
                        {talent.area}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/90">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {talent.rating.toFixed(1)} ({talent.review_count} ulasan)
                      </span>
                      <span>{talent.completed_gigs}+ panggung selesai</span>
                      <span>{talent.years_active} tahun aktif</span>
                    </div>
                  </div>
                </div>

                {/* Quick Price Anchor */}
                <div className="flex items-center gap-3 pb-1">
                  <div className="text-left sm:text-right">
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/45">
                      Mulai Dari
                    </span>
                    <span className="text-xl font-medium tabular-nums text-white">
                      {formatIDR(talent.base_price)}
                    </span>
                  </div>
                  <a
                    href="#booking-panel"
                    className="rounded-full bg-white px-5 py-2.5 text-[12px] font-medium text-[#151210] shadow-md transition-opacity hover:opacity-92"
                  >
                    Booking Sekarang
                  </a>
                </div>
              </div>

              {/* OFFICIAL SOCIAL MEDIA BAR: INSTAGRAM · TIKTOK · YOUTUBE · FACEBOOK */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-4">
                {socialEntries.map(({ key, label, data }) => (
                  <a
                    key={key}
                    href={data!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-[14px] border border-white/12 bg-white/6 px-3.5 py-2.5 transition-colors hover:border-white/28 hover:bg-white/12"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/35 text-white/85 group-hover:bg-white group-hover:text-[#151210] transition-colors">
                        <SocialBrandIcon network={key} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] text-white/48">{label}</div>
                        <div className="truncate text-[11.5px] font-medium text-white">
                          {data!.handle}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="block text-[10.5px] tabular-nums text-white/75">
                        {data!.followers}
                      </span>
                      <ExternalLink className="ml-auto mt-0.5 h-3 w-3 text-white/35 group-hover:text-white" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 2-COLUMN PROFILE BODY (Left: Bio + Members + Media Embed Catalog + Packages | Right: Sticky Escrow Booking) */}
          <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-12">
            {/* LEFT COLUMN (8 COLS) */}
            <div className="space-y-6 lg:col-span-8">
              {/* 1. BIO & FORMASI BAND / TECHNICAL RIDER */}
              <section className="rounded-[22px] border border-white/14 bg-[#1D1916]/82 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[15px] font-medium text-white">
                    Bio & Profil {talent.entity_type === "band" ? "Band" : "Personal"}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-white/18 bg-white/12 px-2.5 py-0.5 text-[10.5px] text-white">
                      {talent.category}
                    </span>
                    {talent.genres.map((g) => (
                      <span
                        key={g}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10.5px] text-white/68"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-[13px] leading-[1.7] text-white/75">
                  {talent.extended_bio}
                </p>

                {/* Band Lineup (only for Band entity_type) */}
                {talent.entity_type === "band" && talent.members && (
                  <div className="mt-5 border-t border-white/10 pt-5">
                    <h3 className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                      Formasi Personel Band ({talent.members.length} Anggota)
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {talent.members.map((m) => (
                        <div
                          key={m.name}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/12 text-[11px] font-medium text-white">
                            {m.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-[12.5px] font-medium text-white">
                              {m.name}
                            </div>
                            <div className="truncate text-[10.5px] text-white/55">
                              {m.role}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Rider */}
                <div className="mt-5 border-t border-white/10 pt-5">
                  <h3 className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Technical Rider Ringkas
                  </h3>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {talent.technical_rider.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 text-[11.5px] text-white/68"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 2. KATALOG MEDIA EMBED (YOUTUBE · TIKTOK · INSTAGRAM) */}
              <section className="rounded-[22px] border border-white/14 bg-[#1D1916]/82 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[15px] font-medium text-white">
                      Katalog Video & Reels Embed
                    </h2>
                    <p className="mt-0.5 text-[11.5px] text-white/52">
                      Putar langsung portofolio dari YouTube, TikTok, dan
                      Instagram atau tempel link embed baru.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddMediaOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#151210] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    {addMediaOpen ? (
                      <>
                        <X className="h-3.5 w-3.5" />
                        Tutup Form
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Tambah Embed YT / TikTok / IG
                      </>
                    )}
                  </button>
                </div>

                {/* Inline Add Embed Form */}
                {addMediaOpen && (
                  <form
                    onSubmit={handleAddMedia}
                    className="mt-4 space-y-3 rounded-2xl border border-white/18 bg-black/30 p-4 text-[12px]"
                  >
                    <div className="text-[11px] text-white/65">
                      Tempel tautan publik dari{" "}
                      <strong className="text-white">YouTube</strong>,{" "}
                      <strong className="text-white">TikTok</strong>, atau{" "}
                      <strong className="text-white">Instagram Reel/Post</strong>
                      :
                    </div>
                    <input
                      type="url"
                      required
                      value={newMediaUrl}
                      onChange={(e) => {
                        setNewMediaUrl(e.target.value);
                        setMediaError(null);
                      }}
                      placeholder="https://www.youtube.com/watch?v=... atau https://www.instagram.com/reel/... atau https://www.tiktok.com/@.../video/..."
                      className="w-full rounded-xl border border-white/14 bg-white/6 px-3.5 py-2 text-white placeholder:text-white/35 outline-none focus:border-white/35"
                    />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={newMediaTitle}
                        onChange={(e) => setNewMediaTitle(e.target.value)}
                        placeholder="Judul penampilan (mis: Live Akustik Dago)"
                        className="rounded-xl border border-white/14 bg-white/6 px-3.5 py-2 text-white placeholder:text-white/35 outline-none"
                      />
                      <input
                        type="text"
                        value={newMediaVenue}
                        onChange={(e) => setNewMediaVenue(e.target.value)}
                        placeholder="Lokasi / Venue (mis: Braga Heritage)"
                        className="rounded-xl border border-white/14 bg-white/6 px-3.5 py-2 text-white placeholder:text-white/35 outline-none"
                      />
                    </div>
                    {mediaError && (
                      <p className="text-[11px] text-amber-300">{mediaError}</p>
                    )}
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="rounded-full bg-white px-5 py-1.5 text-[11.5px] font-medium text-[#151210] cursor-pointer"
                      >
                        Simpan & Embed ke Katalog
                      </button>
                    </div>
                  </form>
                )}

                {/* Platform Filter Tabs */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: `Semua (${talent.media_catalog.length})` },
                      { id: "youtube", label: "YouTube" },
                      { id: "tiktok", label: "TikTok" },
                      { id: "instagram", label: "Instagram" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPlatformFilter(tab.id)}
                      className={`rounded-full px-3.5 py-1 text-[11px] transition-colors cursor-pointer ${
                        platformFilter === tab.id
                          ? "bg-white font-medium text-[#151210]"
                          : "border border-white/12 bg-white/6 text-white/70 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Active Stage Embed Player */}
                {activeMedia && (
                  <div className="mt-4 overflow-hidden rounded-[18px] border border-white/14 bg-[#0E0D0C]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/16 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white">
                          {getPlatformLabel(activeMedia.platform)} Embed
                        </span>
                        <span className="truncate font-medium text-white/90">
                          {activeMedia.title}
                        </span>
                      </div>
                      <a
                        href={activeMedia.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white/55 hover:text-white"
                      >
                        <span>Buka Asli</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    {activeMedia.platform === "youtube" ? (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          key={activeMedia.embed_url}
                          src={activeMedia.embed_url}
                          title={activeMedia.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      /* TikTok & Instagram Vertical Showcase Stage */
                      <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden p-5">
                        <img
                          src={activeMedia.thumbnail}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
                        />
                        {liveEmbedLoaded ? (
                          <div className="relative z-10 w-full max-w-[340px] overflow-hidden rounded-2xl border border-white/18 bg-black shadow-2xl">
                            <iframe
                              key={activeMedia.embed_url}
                              src={activeMedia.embed_url}
                              title={activeMedia.title}
                              className="h-[480px] w-full"
                              allow="encrypted-media; fullscreen"
                            />
                          </div>
                        ) : (
                          <div className="relative z-10 flex w-full max-w-[300px] flex-col items-center overflow-hidden rounded-[20px] border border-white/20 bg-[#171412]/90 shadow-2xl">
                            <div className="relative aspect-[9/12] w-full overflow-hidden">
                              <img
                                src={activeMedia.thumbnail}
                                alt={activeMedia.title}
                                className="h-full w-full object-cover brightness-[0.75]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                                <button
                                  type="button"
                                  onClick={() => setLiveEmbedLoaded(true)}
                                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#151210] shadow-xl transition-transform hover:scale-105 cursor-pointer"
                                >
                                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                                </button>
                                <p className="mt-3 text-[13px] font-medium text-white">
                                  Putar Embed {getPlatformLabel(activeMedia.platform)}
                                </p>
                                <p className="mt-1 text-[11px] text-white/65">
                                  {activeMedia.venue_note} · {activeMedia.duration}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Media Catalog Thumbnail Shelf */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredCatalog.map((item) => {
                    const active = activeMedia?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectMedia(item)}
                        className={`group flex items-center gap-3 rounded-[16px] border p-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? "border-white/50 bg-white/12"
                            : "border-white/10 bg-black/22 hover:border-white/25"
                        }`}
                      >
                        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-black">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="h-full w-full object-cover brightness-85 group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#151210]">
                              <Play className="ml-0.5 h-3 w-3 fill-current" />
                            </span>
                          </div>
                          <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px] tabular-nums text-white">
                            {item.duration}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full border border-white/14 bg-white/8 px-2 py-0.5 text-[9.5px] text-white/80">
                            {getPlatformLabel(item.platform)}
                          </span>
                          <p className="mt-1 truncate text-[12px] font-medium text-white">
                            {item.title}
                          </p>
                          <p className="truncate text-[10.5px] text-white/50">
                            {item.venue_note}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. PILIHAN PAKET PENAMPILAN */}
              <section className="rounded-[22px] border border-white/14 bg-[#1D1916]/82 p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Music2 className="h-4 w-4 text-white/70" />
                  <h2 className="text-[15px] font-medium text-white">
                    Paket Penampilan & Harga
                  </h2>
                </div>
                <div className="mt-4 space-y-3">
                  {talent.packages.map((pkg, idx) => {
                    const selected = idx === selectedPkgIndex;
                    return (
                      <button
                        key={pkg.name}
                        type="button"
                        onClick={() => setSelectedPkgIndex(idx)}
                        className={`w-full rounded-[16px] border p-4 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-white/55 bg-white/12"
                            : "border-white/12 bg-black/22 hover:border-white/28"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[13.5px] font-medium text-white">
                                {pkg.name}
                              </span>
                              <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] text-white/80">
                                {pkg.duration}
                              </span>
                            </div>
                            <ul className="mt-2.5 space-y-1">
                              {pkg.includes.map((line) => (
                                <li
                                  key={line}
                                  className="flex items-center gap-2 text-[11.5px] text-white/65"
                                >
                                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="text-right">
                            <div className="text-[15px] font-medium tabular-nums text-white">
                              {formatIDR(pkg.price)}
                            </div>
                            <div className="mt-1 text-[10.5px] text-white/50">
                              {selected ? "Paket Terpilih" : "Klik untuk pilih"}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN (4 COLS): STICKY ESCROW BOOKING + OTHER TALENTS */}
            <aside className="space-y-5 lg:col-span-4">
              <div
                id="booking-panel"
                className="sticky top-6 space-y-5"
              >
                <div className="rounded-[22px] border border-white/16 bg-[#1A1614]/88 p-5 shadow-xl">
                  {confirmedId ? (
                    <div className="py-4 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-950/70 text-emerald-300">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <p className="mt-3 text-[10.5px] uppercase tracking-[0.2em] text-emerald-300">
                        Escrow Terkunci · #{confirmedId}
                      </p>
                      <h3 className="mt-1.5 text-[16px] font-medium text-white">
                        Booking Berhasil!
                      </h3>
                      <p className="mt-1.5 text-[11.5px] text-white/65">
                        Dana {formatIDR(totalAmount)} ditahan aman hingga acara{" "}
                        {eventDate} selesai.
                      </p>
                      <div className="mt-5 flex flex-col gap-2">
                        <Link
                          href={dashboardHref}
                          className="rounded-full bg-white py-2.5 text-[12px] font-medium text-[#151210]"
                        >
                          Pantau di Dashboard Klien
                        </Link>
                        <button
                          type="button"
                          onClick={() => setConfirmedId(null)}
                          className="rounded-full border border-white/16 py-2 text-[11.5px] text-white/75 cursor-pointer"
                        >
                          Buat Booking Lain
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleBooking} className="space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-white/10 pb-3.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                          <ShieldCheck className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="text-[13.5px] font-medium text-white">
                            Booking Sistem Escrow
                          </h3>
                          <p className="text-[10.5px] text-white/50">
                            Rekber aman · biaya layanan 5%
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/60">
                          Tanggal Acara
                        </label>
                        <div className="relative mt-1">
                          <Calendar className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-white/40" />
                          <input
                            type="date"
                            required
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full rounded-xl border border-white/14 bg-white/6 py-2 pl-9 pr-3 text-[12px] text-white outline-none focus:border-white/35"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/60">
                          Area Lokasi (Bandung Raya)
                        </label>
                        <select
                          value={venueArea}
                          onChange={(e) =>
                            setVenueArea(e.target.value as BandungSpecificArea)
                          }
                          className="mt-1 w-full rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-[12px] text-white outline-none focus:border-white/35"
                        >
                          {SPECIFIC_AREAS.map((area) => (
                            <option
                              key={area}
                              value={area}
                              className="bg-[#1F1A17] text-white"
                            >
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/60">
                          Catatan Venue / Request Lagu
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Sebutkan lokasi kafe/gedung, jumlah tamu, atau lagu request..."
                          className="mt-1 w-full rounded-xl border border-white/14 bg-white/6 px-3 py-2 text-[12px] text-white placeholder:text-white/35 outline-none focus:border-white/35"
                        />
                      </div>

                      <div className="space-y-2 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[11.5px]">
                        <div className="flex justify-between gap-2 text-white/65">
                          <span className="truncate">{activePackage.name}</span>
                          <span className="shrink-0 tabular-nums text-white">
                            {formatIDR(baseAmount)}
                          </span>
                        </div>
                        <div className="flex justify-between text-white/65">
                          <span>Biaya Layanan Escrow (5%)</span>
                          <span className="tabular-nums text-white">
                            {formatIDR(platformFee)}
                          </span>
                        </div>
                        <div className="flex justify-between border-t border-white/12 pt-2 text-[13px] font-medium text-white">
                          <span>Total Escrow</span>
                          <span className="tabular-nums">
                            {formatIDR(totalAmount)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-[12.5px] font-medium text-[#151210] transition-opacity hover:opacity-92 cursor-pointer"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Konfirmasi & Kunci Escrow
                      </button>
                      <p className="text-center text-[10px] text-white/45">
                        Dana baru dicairkan setelah penampilan selesai.
                      </p>
                    </form>
                  )}
                </div>

                {/* Quick Switch to Other Bandung Personal & Band Profiles */}
                <div className="rounded-[22px] border border-white/12 bg-[#1A1614]/72 p-4">
                  <h3 className="text-[12px] font-medium text-white">
                    Profil Talent Bandung Lainnya
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {otherTalents.map((item) => (
                      <Link
                        key={item.id}
                        href={`${talentBasePath}/${item.slug}`}
                        className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-white/8"
                      >
                        <img
                          src={item.cover_image}
                          alt={item.stage_name}
                          className="h-10 w-8 shrink-0 rounded-lg object-cover object-top"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-medium text-white group-hover:underline">
                            {item.stage_name}
                          </p>
                          <p className="truncate text-[10px] text-white/50">
                            {item.entity_type === "band" ? "Band" : "Personal"} ·{" "}
                            {item.area} · {formatShortIDR(item.base_price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
