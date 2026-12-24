import type { MediaPlatform } from "@/lib/mediaEmbed";

export type UserRole = "client" | "talent" | "eo_wo";

export const BANDUNG_AREAS = [
  "Semua Area Bandung",
  "Bandung Pusat & Braga",
  "Dago & Ciumbuleuit",
  "Setiabudi & Lembang",
  "Cimahi",
  "Buahbatu & Bandung Selatan",
  "Antapani & Bandung Timur",
] as const;

export type BandungAreaFilter = (typeof BANDUNG_AREAS)[number];
export type BandungSpecificArea = Exclude<BandungAreaFilter, "Semua Area Bandung">;

export const TALENT_CATEGORIES = ["Band", "Penyanyi", "MC", "DJ"] as const;
export type TalentCategory = (typeof TALENT_CATEGORIES)[number];

export const TALENT_GENRES = [
  "Akustik",
  "Pop",
  "Jazz",
  "Top 40",
  "Indie",
  "Dangdut",
] as const;
export type TalentGenre = (typeof TALENT_GENRES)[number];

export type TalentEntityType = "personal" | "band";
export type EscrowStatus = "pending" | "held" | "released" | "cancelled";
export type EventType = "public_event" | "open_gig";
export type BriefStatus = "open" | "in_review" | "awarded" | "closed";
export type ApplicationStatus =
  | "submitted"
  | "shortlisted"
  | "accepted"
  | "rejected";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  area: BandungSpecificArea;
  avatar_url?: string;
  whatsapp?: string;
  is_verified: boolean;
}

export interface TalentPackage {
  name: string;
  price: number;
  duration: string;
  includes: string[];
}

export interface TalentMember {
  name: string;
  role: string;
}

export interface TalentSocialLinks {
  instagram?: { handle: string; url: string; followers: string };
  tiktok?: { handle: string; url: string; followers: string };
  youtube?: { handle: string; url: string; followers: string };
  facebook?: { handle: string; url: string; followers: string };
}

export interface MediaCatalogItem {
  id: string;
  title: string;
  platform: MediaPlatform;
  source_url: string;
  embed_url: string;
  thumbnail: string;
  venue_note: string;
  duration: string;
  is_vertical?: boolean;
}

export interface TalentListing {
  id: string;
  slug: string;
  profile_id: string;
  entity_type: TalentEntityType;
  stage_name: string;
  tagline: string;
  category: TalentCategory;
  genres: TalentGenre[];
  area: BandungSpecificArea;
  base_price: number;
  rating: number;
  review_count: number;
  years_active: number;
  completed_gigs: number;
  video_url: string;
  packages: TalentPackage[];
  bio: string;
  extended_bio: string;
  members?: TalentMember[];
  technical_rider: string[];
  social_links: TalentSocialLinks;
  media_catalog: MediaCatalogItem[];
  cover_image: string;
  banner_image: string;
  is_verified: boolean;
  highlight_tag?: string;
}

export interface EoProfile {
  id: string;
  profile_id: string;
  company_name: string;
  area: BandungSpecificArea;
  specialties: string[];
  min_budget: number;
  portfolio_summary: string;
  completed_events: number;
  rating: number;
  cover_image: string;
  is_verified: boolean;
}

export interface EventListing {
  id: string;
  creator_id: string;
  creator_name: string;
  title: string;
  type: EventType;
  area: BandungSpecificArea;
  venue: string;
  event_date: string;
  event_time: string;
  budget: number;
  description: string;
  needed_category?: TalentCategory;
  status: "open" | "closed" | "completed";
  cover_image: string;
}

export interface EventBrief {
  id: string;
  client_id: string;
  client_name: string;
  target_eo_id: string | null;
  target_eo_name?: string;
  event_type: string;
  area: BandungSpecificArea;
  event_date: string;
  guest_count: number;
  budget_range: string;
  include_talent_bundle: boolean;
  notes: string;
  status: BriefStatus;
  created_at: string;
}

export interface BriefProposal {
  id: string;
  brief_id: string;
  eo_id: string;
  eo_name: string;
  quoted_budget: number;
  proposal_note: string;
  status: "sent" | "accepted" | "declined";
  created_at: string;
}

export interface BookingRecord {
  id: string;
  client_id: string;
  client_name: string;
  talent_id: string;
  talent_name: string;
  talent_cover: string;
  event_date: string;
  package_name: string;
  venue_area: BandungSpecificArea;
  notes: string;
  base_amount: number;
  platform_fee: number;
  total_amount: number;
  escrow_status: EscrowStatus;
  created_at: string;
}

export interface GigApplication {
  id: string;
  event_id: string;
  event_title: string;
  event_area: BandungSpecificArea;
  event_date: string;
  talent_id: string;
  talent_name: string;
  pitch_message: string;
  portfolio_url: string;
  proposed_fee: number;
  status: ApplicationStatus;
  created_at: string;
}
