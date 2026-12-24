"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEMO_USERS,
  INITIAL_BOOKINGS,
  INITIAL_BRIEFS,
  INITIAL_EO_PROFILES,
  INITIAL_EVENTS,
  INITIAL_GIG_APPLICATIONS,
  INITIAL_PROPOSALS,
  INITIAL_TALENTS,
} from "@/data/bandungMockData";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import type {
  ApplicationStatus,
  BandungSpecificArea,
  BookingRecord,
  BriefProposal,
  EoProfile,
  EscrowStatus,
  EventBrief,
  EventListing,
  EventType,
  GigApplication,
  MediaCatalogItem,
  TalentCategory,
  TalentListing,
  TalentPackage,
  UserProfile,
  UserRole,
} from "@/types/panggunghub";

const STORAGE_KEY = "panggunghub_bandung_state_v3";

interface PanggungHubContextValue {
  mode: "supabase" | "demo";
  currentUser: UserProfile | null;
  talents: TalentListing[];
  eoProfiles: EoProfile[];
  events: EventListing[];
  bookings: BookingRecord[];
  briefs: EventBrief[];
  proposals: BriefProposal[];
  gigApplications: GigApplication[];
  savedIds: string[];
  toggleSaved: (id: string) => void;
  // Auth
  switchDemoRole: (role: UserRole) => void;
  loginWithEmail: (
    email: string,
    password: string,
    fallbackRole?: UserRole
  ) => Promise<{ ok: boolean; message: string }>;
  registerAccount: (payload: {
    email: string;
    password: string;
    fullName: string;
    role: UserRole;
    area: BandungSpecificArea;
    whatsapp: string;
  }) => Promise<{ ok: boolean; message: string }>;
  logout: () => Promise<void>;
  // CRUD Marketplace
  createBooking: (payload: {
    talent: TalentListing;
    packageName: string;
    baseAmount: number;
    eventDate: string;
    venueArea: BandungSpecificArea;
    notes: string;
  }) => BookingRecord;
  updateBookingEscrow: (bookingId: string, status: EscrowStatus) => void;
  createEventBrief: (payload: {
    targetEoId: string | null;
    targetEoName?: string;
    eventType: string;
    area: BandungSpecificArea;
    eventDate: string;
    guestCount: number;
    budgetRange: string;
    includeTalentBundle: boolean;
    notes: string;
  }) => EventBrief;
  submitBriefProposal: (payload: {
    briefId: string;
    quotedBudget: number;
    proposalNote: string;
  }) => BriefProposal;
  acceptProposal: (proposalId: string, briefId: string) => void;
  createEventOrGig: (payload: {
    title: string;
    type: EventType;
    area: BandungSpecificArea;
    venue: string;
    eventDate: string;
    eventTime: string;
    budget: number;
    description: string;
    neededCategory?: TalentCategory;
  }) => EventListing;
  applyToOpenGig: (payload: {
    event: EventListing;
    talentId: string;
    talentName: string;
    pitchMessage: string;
    portfolioUrl: string;
    proposedFee: number;
  }) => GigApplication;
  updateGigApplicationStatus: (
    applicationId: string,
    status: ApplicationStatus
  ) => void;
  updateTalentProfileAndPackages: (
    talentId: string,
    bio: string,
    packages: TalentPackage[]
  ) => void;
  addTalentMediaItem: (talentId: string, item: MediaCatalogItem) => void;
}

const PanggungHubContext = createContext<PanggungHubContextValue | null>(null);

interface PersistedState {
  currentUser: UserProfile | null;
  talents: TalentListing[];
  eoProfiles: EoProfile[];
  events: EventListing[];
  bookings: BookingRecord[];
  briefs: EventBrief[];
  proposals: BriefProposal[];
  gigApplications: GigApplication[];
  savedIds: string[];
}

export function PanggungHubProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const mode = isSupabaseConfigured() ? "supabase" : "demo";

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(
    DEMO_USERS.client
  );
  const [talents, setTalents] = useState<TalentListing[]>(INITIAL_TALENTS);
  const [eoProfiles, setEoProfiles] =
    useState<EoProfile[]>(INITIAL_EO_PROFILES);
  const [events, setEvents] = useState<EventListing[]>(INITIAL_EVENTS);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [briefs, setBriefs] = useState<EventBrief[]>(INITIAL_BRIEFS);
  const [proposals, setProposals] =
    useState<BriefProposal[]>(INITIAL_PROPOSALS);
  const [gigApplications, setGigApplications] = useState<GigApplication[]>(
    INITIAL_GIG_APPLICATIONS
  );
  const [savedIds, setSavedIds] = useState<string[]>([
    INITIAL_TALENTS[0].id,
    INITIAL_EVENTS[4].id,
  ]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed.currentUser !== undefined) setCurrentUser(parsed.currentUser);
        if (parsed.talents?.length) setTalents(parsed.talents);
        if (parsed.eoProfiles?.length) setEoProfiles(parsed.eoProfiles);
        if (parsed.events?.length) setEvents(parsed.events);
        if (parsed.bookings) setBookings(parsed.bookings);
        if (parsed.briefs) setBriefs(parsed.briefs);
        if (parsed.proposals) setProposals(parsed.proposals);
        if (parsed.gigApplications) setGigApplications(parsed.gigApplications);
        if (parsed.savedIds) setSavedIds(parsed.savedIds);
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        currentUser,
        talents,
        eoProfiles,
        events,
        bookings,
        briefs,
        proposals,
        gigApplications,
        savedIds,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    currentUser,
    talents,
    eoProfiles,
    events,
    bookings,
    briefs,
    proposals,
    gigApplications,
    savedIds,
  ]);

  // Sync live Supabase session & public catalog if configured
  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    (async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();
          if (profile) {
            setCurrentUser({
              id: profile.id,
              email: user.email || "",
              full_name: profile.full_name,
              role: profile.role as UserRole,
              area: profile.area as BandungSpecificArea,
              avatar_url: profile.avatar_url || undefined,
              whatsapp: profile.whatsapp || undefined,
              is_verified: Boolean(profile.is_verified),
            });
          }
        }
      } catch {
        // Gracefully remain on fallback dataset
      }
    })();
  }, []);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const switchDemoRole = (role: UserRole) => {
    setCurrentUser(DEMO_USERS[role]);
  };

  const loginWithEmail = async (
    email: string,
    password: string,
    fallbackRole: UserRole = "client"
  ) => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        return { ok: false, message: error.message };
      }
      if (data.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .single();
        setCurrentUser({
          id: data.user.id,
          email: data.user.email || email,
          full_name: profile?.full_name || email.split("@")[0],
          role: (profile?.role as UserRole) || fallbackRole,
          area:
            (profile?.area as BandungSpecificArea) || "Bandung Pusat & Braga",
          whatsapp: profile?.whatsapp || undefined,
          is_verified: Boolean(profile?.is_verified),
        });
      }
      return { ok: true, message: "Berhasil masuk via Supabase Auth." };
    }

    // Demo fallback login
    const base = DEMO_USERS[fallbackRole];
    setCurrentUser({
      ...base,
      email: email.trim() || base.email,
    });
    return {
      ok: true,
      message: `Masuk sebagai ${fallbackRole.toUpperCase()} (Mode Demo Lokal Bandung).`,
    };
  };

  const registerAccount = async (payload: {
    email: string;
    password: string;
    fullName: string;
    role: UserRole;
    area: BandungSpecificArea;
    whatsapp: string;
  }) => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: payload.email,
        password: payload.password,
      });
      if (error) {
        return { ok: false, message: error.message };
      }
      if (data.user) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          full_name: payload.fullName,
          role: payload.role,
          area: payload.area,
          whatsapp: payload.whatsapp,
          is_verified: false,
        });
        setCurrentUser({
          id: data.user.id,
          email: payload.email,
          full_name: payload.fullName,
          role: payload.role,
          area: payload.area,
          whatsapp: payload.whatsapp,
          is_verified: false,
        });
      }
      return { ok: true, message: "Akun berhasil didaftarkan di Supabase." };
    }

    setCurrentUser({
      id: `demo-${Date.now()}`,
      email: payload.email,
      full_name: payload.fullName,
      role: payload.role,
      area: payload.area,
      whatsapp: payload.whatsapp,
      is_verified: true,
    });
    return {
      ok: true,
      message: "Registrasi berhasil (Mode Demo Lokal aktif).",
    };
  };

  const logout = async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
  };

  const createBooking: PanggungHubContextValue["createBooking"] = ({
    talent,
    packageName,
    baseAmount,
    eventDate,
    venueArea,
    notes,
  }) => {
    const platformFee = Math.round(baseAmount * 0.05);
    const totalAmount = baseAmount + platformFee;
    const activeClient = currentUser || DEMO_USERS.client;

    const record: BookingRecord = {
      id: `bk-${Date.now().toString().slice(-5)}`,
      client_id: activeClient.id,
      client_name: activeClient.full_name,
      talent_id: talent.id,
      talent_name: talent.stage_name,
      talent_cover: talent.cover_image,
      event_date: eventDate,
      package_name: packageName,
      venue_area: venueArea,
      notes,
      base_amount: baseAmount,
      platform_fee: platformFee,
      total_amount: totalAmount,
      escrow_status: "held",
      created_at: new Date().toISOString(),
    };

    setBookings((prev) => [record, ...prev]);

    const supabase = getSupabaseBrowserClient();
    if (supabase && currentUser) {
      void supabase.from("bookings").insert({
        client_id: currentUser.id,
        talent_id: talent.id,
        event_date: eventDate,
        package_name: packageName,
        venue_area: venueArea,
        notes,
        total_amount: totalAmount,
        platform_fee: platformFee,
        escrow_status: "held",
      });
    }

    return record;
  };

  const updateBookingEscrow = (bookingId: string, status: EscrowStatus) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId ? { ...item, escrow_status: status } : item
      )
    );
  };

  const createEventBrief: PanggungHubContextValue["createEventBrief"] = (
    payload
  ) => {
    const activeClient = currentUser || DEMO_USERS.client;
    const brief: EventBrief = {
      id: `br-${Date.now().toString().slice(-5)}`,
      client_id: activeClient.id,
      client_name: activeClient.full_name,
      target_eo_id: payload.targetEoId,
      target_eo_name: payload.targetEoName,
      event_type: payload.eventType,
      area: payload.area,
      event_date: payload.eventDate,
      guest_count: payload.guestCount,
      budget_range: payload.budgetRange,
      include_talent_bundle: payload.includeTalentBundle,
      notes: payload.notes,
      status: "open",
      created_at: new Date().toISOString(),
    };

    setBriefs((prev) => [brief, ...prev]);

    const supabase = getSupabaseBrowserClient();
    if (supabase && currentUser) {
      void supabase.from("event_briefs").insert({
        client_id: currentUser.id,
        target_eo_id: payload.targetEoId,
        event_type: payload.eventType,
        area: payload.area,
        event_date: payload.eventDate,
        guest_count: payload.guestCount,
        budget_range: payload.budgetRange,
        include_talent_bundle: payload.includeTalentBundle,
        notes: payload.notes,
        status: "open",
      });
    }

    return brief;
  };

  const submitBriefProposal: PanggungHubContextValue["submitBriefProposal"] = ({
    briefId,
    quotedBudget,
    proposalNote,
  }) => {
    const activeEo =
      eoProfiles.find((e) => e.profile_id === currentUser?.id) ||
      eoProfiles[1];

    const proposal: BriefProposal = {
      id: `pr-${Date.now().toString().slice(-5)}`,
      brief_id: briefId,
      eo_id: activeEo.id,
      eo_name: activeEo.company_name,
      quoted_budget: quotedBudget,
      proposal_note: proposalNote,
      status: "sent",
      created_at: new Date().toISOString(),
    };

    setProposals((prev) => [proposal, ...prev]);
    setBriefs((prev) =>
      prev.map((b) => (b.id === briefId ? { ...b, status: "in_review" } : b))
    );
    return proposal;
  };

  const acceptProposal = (proposalId: string, briefId: string) => {
    setProposals((prev) =>
      prev.map((p) =>
        p.brief_id === briefId
          ? { ...p, status: p.id === proposalId ? "accepted" : "declined" }
          : p
      )
    );
    setBriefs((prev) =>
      prev.map((b) => (b.id === briefId ? { ...b, status: "awarded" } : b))
    );
  };

  const createEventOrGig: PanggungHubContextValue["createEventOrGig"] = (
    payload
  ) => {
    const creator = currentUser || DEMO_USERS.eo_wo;
    const item: EventListing = {
      id: `ev-${Date.now().toString().slice(-5)}`,
      creator_id: creator.id,
      creator_name: creator.full_name,
      title: payload.title,
      type: payload.type,
      area: payload.area,
      venue: payload.venue,
      event_date: payload.eventDate,
      event_time: payload.eventTime,
      budget: payload.budget,
      description: payload.description,
      needed_category: payload.neededCategory,
      status: "open",
      cover_image:
        payload.type === "public_event"
          ? "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85"
          : "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    };

    setEvents((prev) => [item, ...prev]);
    return item;
  };

  const applyToOpenGig: PanggungHubContextValue["applyToOpenGig"] = (
    payload
  ) => {
    const app: GigApplication = {
      id: `ga-${Date.now().toString().slice(-5)}`,
      event_id: payload.event.id,
      event_title: payload.event.title,
      event_area: payload.event.area,
      event_date: payload.event.event_date,
      talent_id: payload.talentId,
      talent_name: payload.talentName,
      pitch_message: payload.pitchMessage,
      portfolio_url: payload.portfolioUrl,
      proposed_fee: payload.proposedFee,
      status: "submitted",
      created_at: new Date().toISOString(),
    };

    setGigApplications((prev) => [app, ...prev]);
    return app;
  };

  const updateGigApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus
  ) => {
    setGigApplications((prev) =>
      prev.map((a) => (a.id === applicationId ? { ...a, status } : a))
    );
  };

  const updateTalentProfileAndPackages = (
    talentId: string,
    bio: string,
    packages: TalentPackage[]
  ) => {
    const minPrice =
      packages.length > 0
        ? Math.min(...packages.map((p) => p.price))
        : undefined;
    setTalents((prev) =>
      prev.map((t) =>
        t.id === talentId
          ? {
              ...t,
              bio,
              packages,
              base_price: minPrice ?? t.base_price,
            }
          : t
      )
    );
  };

  const addTalentMediaItem = (talentId: string, item: MediaCatalogItem) => {
    setTalents((prev) =>
      prev.map((t) =>
        t.id === talentId
          ? { ...t, media_catalog: [item, ...t.media_catalog] }
          : t
      )
    );
  };

  return (
    <PanggungHubContext.Provider
      value={{
        mode,
        currentUser,
        talents,
        eoProfiles,
        events,
        bookings,
        briefs,
        proposals,
        gigApplications,
        savedIds,
        toggleSaved,
        switchDemoRole,
        loginWithEmail,
        registerAccount,
        logout,
        createBooking,
        updateBookingEscrow,
        createEventBrief,
        submitBriefProposal,
        acceptProposal,
        createEventOrGig,
        applyToOpenGig,
        updateGigApplicationStatus,
        updateTalentProfileAndPackages,
        addTalentMediaItem,
      }}
    >
      {children}
    </PanggungHubContext.Provider>
  );
}

export function usePanggungHub() {
  const ctx = useContext(PanggungHubContext);
  if (!ctx) {
    throw new Error("usePanggungHub must be used within PanggungHubProvider");
  }
  return ctx;
}
