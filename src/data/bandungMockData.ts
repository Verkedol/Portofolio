import type {
  BookingRecord,
  BriefProposal,
  EoProfile,
  EventBrief,
  EventListing,
  GigApplication,
  TalentListing,
  UserProfile,
} from "@/types/panggunghub";

export const DEMO_USERS: Record<"client" | "talent" | "eo_wo", UserProfile> = {
  client: {
    id: "11111111-1111-4111-8111-000000000001",
    email: "klien@panggunghub.id",
    full_name: "Rizal Fadhilah (Kopi Braga)",
    role: "client",
    area: "Bandung Pusat & Braga",
    whatsapp: "+628122011001",
    is_verified: true,
  },
  talent: {
    id: "11111111-1111-4111-8111-000000000011",
    email: "senjadibraga@panggunghub.id",
    full_name: "Senja di Braga Trio",
    role: "talent",
    area: "Bandung Pusat & Braga",
    whatsapp: "+628122011011",
    is_verified: true,
  },
  eo_wo: {
    id: "11111111-1111-4111-8111-000000000022",
    email: "bragakreasi@panggunghub.id",
    full_name: "Braga Kreasi Live",
    role: "eo_wo",
    area: "Bandung Pusat & Braga",
    whatsapp: "+628122011022",
    is_verified: true,
  },
};

export const INITIAL_TALENTS: TalentListing[] = [
  {
    id: "22222222-2222-4222-8222-000000000001",
    profile_id: "11111111-1111-4111-8111-000000000011",
    stage_name: "Senja di Braga Trio",
    category: "Band",
    genres: ["Akustik", "Indie", "Pop"],
    area: "Bandung Pusat & Braga",
    base_price: 1800000,
    rating: 4.9,
    review_count: 42,
    video_url: "https://www.youtube.com/embed/jfKfPfyJRdk",
    packages: [
      {
        name: "Akustik Kafe 2 Jam (2×45 menit)",
        price: 1800000,
        duration: "2 Jam",
        includes: [
          "Vokal + Gitar Akustik + Cajon",
          "Sound check 45 menit sebelum acara",
          "Request hingga 5 lagu pilihan",
        ],
      },
      {
        name: "Intimate Garden Acoustic (3 Jam)",
        price: 3200000,
        duration: "3 Jam",
        includes: [
          "Formasi Kuartet + Bass/Saxophone",
          "Mini PA System opsional untuk 100 pax",
          "Setlist custom pernikahan / brand",
        ],
      },
    ],
    bio: "Trio akustik asal Jalan Braga yang rutin mengisi coffee shop heritage, intimate wedding Lembang, dan peluncuran brand lokal Bandung.",
    cover_image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "Favorit Kafe Braga",
  },
  {
    id: "22222222-2222-4222-8222-000000000002",
    profile_id: "11111111-1111-4111-8111-000000000012",
    stage_name: "Nadia Larasati",
    category: "Penyanyi",
    genres: ["Jazz", "Pop", "Akustik"],
    area: "Dago & Ciumbuleuit",
    base_price: 1500000,
    rating: 5.0,
    review_count: 31,
    video_url: "https://www.youtube.com/embed/Dx5qFachd3A",
    packages: [
      {
        name: "Soloist Lounge & Dinner (2 Jam)",
        price: 1500000,
        duration: "2 Jam",
        includes: [
          "Solo vocal + backing track lossless",
          "2 sesi × 45 menit",
          "Wardrobe formal / semi-formal",
        ],
      },
      {
        name: "Nadia + Grand Piano / Guitarist",
        price: 2900000,
        duration: "3 Jam",
        includes: [
          "Duo vokal & pianis jazz Bandung",
          "Ideal untuk resepsi hotel Dago & gala dinner",
          "Gratis 2 lagu aransemen khusus",
        ],
      },
    ],
    bio: "Vokalis jazz & pop berkarakter hangat dari kawasan Dago Atas. Berpengalaman tampil di hotel bintang 5, rooftop lounge, dan akad nikah.",
    cover_image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "Top Rated 5.0",
  },
  {
    id: "22222222-2222-4222-8222-000000000003",
    profile_id: "11111111-1111-4111-8111-000000000013",
    stage_name: "Raka Pratama MC",
    category: "MC",
    genres: ["Pop", "Top 40"],
    area: "Setiabudi & Lembang",
    base_price: 2200000,
    rating: 4.9,
    review_count: 64,
    video_url: "https://www.youtube.com/embed/jfKfPfyJRdk",
    packages: [
      {
        name: "MC Corporate Gathering & Seminar",
        price: 2200000,
        duration: "Half Day (4 Jam)",
        includes: [
          "Bilingual Indonesia – English",
          "Technical meeting & penyusunan rundown",
          "Ice-breaking interaktif audiens",
        ],
      },
      {
        name: "MC Wedding Akad + Resepsi",
        price: 3800000,
        duration: "Full Day (6 Jam)",
        includes: [
          "Pendampingan gladi resik & cue keluarga",
          "Koordinasi langsung dengan WO & band",
          "Kostum beskap/jas menyesuaikan tema",
        ],
      },
    ],
    bio: "Master of Ceremony bilingual (ID/EN) spesialis outdoor wedding Lembang, gathering BUMN, dan konferensi startup Bandung.",
    cover_image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "Bilingual ID/EN",
  },
  {
    id: "22222222-2222-4222-8222-000000000004",
    profile_id: "11111111-1111-4111-8111-000000000014",
    stage_name: "DJ Keiko Vance",
    category: "DJ",
    genres: ["Top 40", "Pop", "Indie"],
    area: "Dago & Ciumbuleuit",
    base_price: 2750000,
    rating: 4.8,
    review_count: 27,
    video_url: "https://www.youtube.com/embed/4xDzrJKXOOY",
    packages: [
      {
        name: "Sunset Rooftop & Cafe Set (2 Jam)",
        price: 2750000,
        duration: "2 Jam",
        includes: [
          "Nu-disco, City Pop, & Indie House",
          "Controller Pioneer DDJ-FLX10 pribadi",
          "Kabel & interface audio siap colok",
        ],
      },
      {
        name: "Wedding After-Party & Club Night",
        price: 4500000,
        duration: "3 Jam",
        includes: [
          "Open format Top 40 & R&B Mashup",
          "Koordinasi lighting cue & MC hype",
          "Request playlist pengantin/klien",
        ],
      },
    ],
    bio: "DJ open-format dan nu-disco berbasis di Ciumbuleuit. Sering mengisi after-party wedding, pop-up market, dan rooftop cafe Bandung Utara.",
    cover_image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "After-Party Specialist",
  },
  {
    id: "22222222-2222-4222-8222-000000000005",
    profile_id: "11111111-1111-4111-8111-000000000015",
    stage_name: "Parahyangan Symphony",
    category: "Band",
    genres: ["Top 40", "Jazz", "Pop"],
    area: "Buahbatu & Bandung Selatan",
    base_price: 4800000,
    rating: 5.0,
    review_count: 53,
    video_url: "https://www.youtube.com/embed/Dx5qFachd3A",
    packages: [
      {
        name: "Full Band Wedding 6 Personel",
        price: 4800000,
        duration: "3 Jam",
        includes: [
          "2 Vokalis (Male & Female), Keyboard, Gitar, Bass, Drum",
          "Wardrobe serasi tema resepsi",
          "300+ katalog lagu Jazz, Pop, & Top 40",
        ],
      },
      {
        name: "Corporate Gala & Awarding Night",
        price: 6500000,
        duration: "4 Jam",
        includes: [
          "Full band 7 personel + Saxophone",
          "Sound engineer pendamping di FOH",
          "Bumper musik prosesi & awarding",
        ],
      },
    ],
    bio: "Band wedding & gala premium dari Buahbatu dengan aransemen bersih dan repertoar 300+ lagu mulai dari jazz klasik hingga Top 40.",
    cover_image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "Full Band Wedding",
  },
  {
    id: "22222222-2222-4222-8222-000000000006",
    profile_id: "11111111-1111-4111-8111-000000000016",
    stage_name: "Antapani Koplo Collective",
    category: "Band",
    genres: ["Dangdut", "Pop", "Top 40"],
    area: "Antapani & Bandung Timur",
    base_price: 3500000,
    rating: 4.9,
    review_count: 38,
    video_url: "https://www.youtube.com/embed/4xDzrJKXOOY",
    packages: [
      {
        name: "Koplo Ambyar Festival Set (90 Menit)",
        price: 3500000,
        duration: "90 Menit",
        includes: [
          "Full percussion kendang + 5 personel",
          "Interaksi penonton & sesi sing-along",
          "Cocok untuk pensi & closing gathering",
        ],
      },
      {
        name: "Pesta Rakyat & Family Gathering",
        price: 5200000,
        duration: "3 Jam",
        includes: [
          "Pop Sunda, Dangdut Modern, & Koplo",
          "MC interaktif pendamping panggung",
          "Gimmick games & doorprize musik",
        ],
      },
    ],
    bio: "Kolektif musik panggung energik asal Antapani yang meramu pop Indonesia, Sunda modern, dan dangdut koplo elegan untuk gathering & pensi.",
    cover_image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
    highlight_tag: "Crowd Favorite",
  },
];

export const INITIAL_EO_PROFILES: EoProfile[] = [
  {
    id: "33333333-3333-4333-8333-000000000001",
    profile_id: "11111111-1111-4111-8111-000000000021",
    company_name: "Kirana Pine Wedding & Event",
    area: "Setiabudi & Lembang",
    specialties: ["Wedding", "Intimate Outdoor"],
    min_budget: 35000000,
    portfolio_summary:
      "Spesialis hutan pinus Lembang, Cikole, dan vila Setiabudi. Menangani 120+ pernikahan outdoor & indoor dengan kru lapangan berseragam.",
    completed_events: 124,
    rating: 5.0,
    cover_image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
  },
  {
    id: "33333333-3333-4333-8333-000000000002",
    profile_id: "11111111-1111-4111-8111-000000000022",
    company_name: "Braga Kreasi Live",
    area: "Bandung Pusat & Braga",
    specialties: ["Live Music Kafe", "Festival", "Brand Activation"],
    min_budget: 12000000,
    portfolio_summary:
      "Kurator panggung musik mingguan kafe Bandung Pusat, pop-up festival kreatif, dan peluncuran produk F&B di koridor Braga–Naripan.",
    completed_events: 89,
    rating: 4.9,
    cover_image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
  },
  {
    id: "33333333-3333-4333-8333-000000000003",
    profile_id: "11111111-1111-4111-8111-000000000023",
    company_name: "Dago Summit Corporate EO",
    area: "Dago & Ciumbuleuit",
    specialties: ["Corporate Gathering", "Conference", "Awarding"],
    min_budget: 25000000,
    portfolio_summary:
      "Mitra tepercaya perusahaan teknologi & perbankan untuk townhall, gala dinner hotel Dago, dan outing outbound Ciwidey–Lembang.",
    completed_events: 96,
    rating: 4.9,
    cover_image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
  },
  {
    id: "33333333-3333-4333-8333-000000000004",
    profile_id: "11111111-1111-4111-8111-000000000024",
    company_name: "Cimahi Stage Production",
    area: "Cimahi",
    specialties: ["Festival", "Corporate Gathering", "Live Music Kafe"],
    min_budget: 15000000,
    portfolio_summary:
      "Produksi panggung lengkap (rigging, FOH sound, lighting, LED videotron) untuk pensi kampus, festival komunitas Cimahi & Bandung Barat.",
    completed_events: 72,
    rating: 4.8,
    cover_image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=85",
    is_verified: true,
  },
];

export const INITIAL_EVENTS: EventListing[] = [
  // 4 ACARA PUBLIK
  {
    id: "44444444-4444-4444-8444-000000000001",
    creator_id: "11111111-1111-4111-8111-000000000022",
    creator_name: "Braga Kreasi Live",
    title: "Braga Friday Vinyl & Acoustic Night",
    type: "public_event",
    area: "Bandung Pusat & Braga",
    venue: "Kopi Braga Heritage Courtyard",
    event_date: "2027-01-08",
    event_time: "19:30 WIB",
    budget: 0,
    description:
      "Sesi musik akustik & pemutaran piringan hitam indie Bandung setiap Jumat malam. Gratis masuk dengan pembelian minuman.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "44444444-4444-4444-8444-000000000002",
    creator_id: "11111111-1111-4111-8111-000000000021",
    creator_name: "Kirana Pine Wedding & Event",
    title: "Lembang Pine Forest Jazz Picnic",
    type: "public_event",
    area: "Setiabudi & Lembang",
    venue: "Orchid & Pine Deck Cikole",
    event_date: "2027-01-16",
    event_time: "16:00 WIB",
    budget: 125000,
    description:
      "Piknik sore ditemani kuartet jazz lokal, tenant kopi artisan Lembang, dan instalasi cahaya senja di tengah hutan pinus.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "44444444-4444-4444-8444-000000000003",
    creator_id: "11111111-1111-4111-8111-000000000023",
    creator_name: "Dago Summit Corporate EO",
    title: "Dago Pakar Sunset Rooftop Session",
    type: "public_event",
    area: "Dago & Ciumbuleuit",
    venue: "Awan Langit Rooftop Bar, Dago Pakar",
    event_date: "2027-01-17",
    event_time: "17:30 WIB",
    budget: 75000,
    description:
      "City-pop & nu-disco DJ set sambil menikmati pemandangan city light Bandung dari teras Dago Pakar.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "44444444-4444-4444-8444-000000000004",
    creator_id: "11111111-1111-4111-8111-000000000024",
    creator_name: "Cimahi Stage Production",
    title: "Cimahi Creative Sound & Food Fest",
    type: "public_event",
    area: "Cimahi",
    venue: "Technopark Amphitheatre Cimahi",
    event_date: "2027-01-24",
    event_time: "15:00 WIB",
    budget: 35000,
    description:
      "Festival akhir pekan menampilkan 8 band indie Cimahi–Bandung, 40 booth kuliner lokal, dan panggung komunitas kreatif.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85",
  },
  // 4 OPEN GIGS
  {
    id: "44444444-4444-4444-8444-000000000005",
    creator_id: "11111111-1111-4111-8111-000000000022",
    creator_name: "Braga Kreasi Live",
    title: "Dicari: Duo/Trio Akustik Reguler Sabtu Malam",
    type: "open_gig",
    area: "Bandung Pusat & Braga",
    venue: "Kedai Rupa & Roastery, Jl. Braga",
    event_date: "2027-01-09",
    event_time: "20:00 WIB",
    budget: 1750000,
    needed_category: "Band",
    description:
      "Mencari duo atau trio akustik bergenre Pop/Indie/Folk untuk mengisi slot 2×45 menit setiap Sabtu malam. Sound system kafe sudah tersedia.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "44444444-4444-4444-8444-000000000006",
    creator_id: "11111111-1111-4111-8111-000000000021",
    creator_name: "Kirana Pine Wedding & Event",
    title: "Open Call: MC Bilingual Intimate Wedding Lembang",
    type: "open_gig",
    area: "Setiabudi & Lembang",
    venue: "Villa Kayu Pinus, Lembang",
    event_date: "2027-01-23",
    event_time: "15:00 WIB",
    budget: 3000000,
    needed_category: "MC",
    description:
      "Dibutuhkan MC berpengalaman bilingual (ID/EN) untuk 120 tamu intimate wedding bernuansa hangat & tidak terlalu formal.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "44444444-4444-4444-8444-000000000007",
    creator_id: "11111111-1111-4111-8111-000000000023",
    creator_name: "Dago Summit Corporate EO",
    title: "Dicari: Penyanyi Jazz / Band Ringan Gala Dinner",
    type: "open_gig",
    area: "Buahbatu & Bandung Selatan",
    venue: "Trans Convention Hall Wing, Buahbatu",
    event_date: "2027-01-29",
    event_time: "19:00 WIB",
    budget: 4200000,
    needed_category: "Penyanyi",
    description:
      "Klien korporat membutuhkan band jazz ringan atau penyanyi + pianis untuk acara makan malam apresiasi mitra (200 pax).",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "44444444-4444-4444-8444-000000000008",
    creator_id: "11111111-1111-4111-8111-000000000024",
    creator_name: "Cimahi Stage Production",
    title: "Open Gig: DJ / Band Penutup Grand Opening Cafe",
    type: "open_gig",
    area: "Antapani & Bandung Timur",
    venue: "Halaman Timur Coffee Space, Antapani",
    event_date: "2027-02-06",
    event_time: "19:30 WIB",
    budget: 2500000,
    needed_category: "DJ",
    description:
      "Grand opening coffee space berkapasitas 300 orang di Antapani. Mencari DJ Nu-Disco/Top 40 atau band upbeat untuk sesi 2 jam.",
    status: "open",
    cover_image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-001",
    client_id: DEMO_USERS.client.id,
    client_name: DEMO_USERS.client.full_name,
    talent_id: INITIAL_TALENTS[0].id,
    talent_name: INITIAL_TALENTS[0].stage_name,
    talent_cover: INITIAL_TALENTS[0].cover_image,
    event_date: "2027-01-15",
    package_name: "Akustik Kafe 2 Jam (2×45 menit)",
    venue_area: "Bandung Pusat & Braga",
    notes: "Sesi soft launching menu kopi seasonal malam Sabtu.",
    base_amount: 1800000,
    platform_fee: 90000,
    total_amount: 1890000,
    escrow_status: "held",
    created_at: "2026-12-22T09:30:00Z",
  },
  {
    id: "bk-002",
    client_id: DEMO_USERS.client.id,
    client_name: DEMO_USERS.client.full_name,
    talent_id: INITIAL_TALENTS[1].id,
    talent_name: INITIAL_TALENTS[1].stage_name,
    talent_cover: INITIAL_TALENTS[1].cover_image,
    event_date: "2027-02-01",
    package_name: "Nadia + Grand Piano / Guitarist",
    venue_area: "Dago & Ciumbuleuit",
    notes: "Makan malam klien VIP di rooftop Dago.",
    base_amount: 2900000,
    platform_fee: 145000,
    total_amount: 3045000,
    escrow_status: "pending",
    created_at: "2026-12-23T14:10:00Z",
  },
];

export const INITIAL_BRIEFS: EventBrief[] = [
  {
    id: "br-001",
    client_id: DEMO_USERS.client.id,
    client_name: DEMO_USERS.client.full_name,
    target_eo_id: null,
    event_type: "Intimate Outdoor Wedding",
    area: "Setiabudi & Lembang",
    event_date: "2027-03-14",
    guest_count: 150,
    budget_range: "Rp 45 Jt – Rp 70 Jt",
    include_talent_bundle: true,
    notes:
      "Tema hutan pinus modern dengan akustik senja & MC bilingual. Butuh dekorasi minimalis dan tenda transparan cadangan hujan.",
    status: "in_review",
    created_at: "2026-12-20T11:00:00Z",
  },
  {
    id: "br-002",
    client_id: DEMO_USERS.client.id,
    client_name: DEMO_USERS.client.full_name,
    target_eo_id: INITIAL_EO_PROFILES[1].id,
    target_eo_name: INITIAL_EO_PROFILES[1].company_name,
    event_type: "Live Music Kafe & Brand Pop-Up",
    area: "Bandung Pusat & Braga",
    event_date: "2027-02-12",
    guest_count: 220,
    budget_range: "Rp 15 Jt – Rp 25 Jt",
    include_talent_bundle: true,
    notes:
      "Mini festival kopi & live band lokal 2 hari di courtyard Braga. Butuh sound system dan perizinan area.",
    status: "open",
    created_at: "2026-12-23T16:45:00Z",
  },
];

export const INITIAL_PROPOSALS: BriefProposal[] = [
  {
    id: "pr-001",
    brief_id: "br-001",
    eo_id: INITIAL_EO_PROFILES[0].id,
    eo_name: INITIAL_EO_PROFILES[0].company_name,
    quoted_budget: 56000000,
    proposal_note:
      "Termasuk full team 10 kru WO, tenda transparan 12×15m, sound system outdoor, serta bundling Senja di Braga Trio + Raka Pratama MC (sudah dipotong diskon 5%).",
    status: "sent",
    created_at: "2026-12-21T08:15:00Z",
  },
];

export const INITIAL_GIG_APPLICATIONS: GigApplication[] = [
  {
    id: "ga-001",
    event_id: "44444444-4444-4444-8444-000000000005",
    event_title: "Dicari: Duo/Trio Akustik Reguler Sabtu Malam",
    event_area: "Bandung Pusat & Braga",
    event_date: "2027-01-09",
    talent_id: INITIAL_TALENTS[0].id,
    talent_name: INITIAL_TALENTS[0].stage_name,
    pitch_message:
      "Halo tim Braga Kreasi! Kami Senja di Braga Trio siap isi slot reguler Sabtu malam dengan setlist folk-indie & pop hangat. Domisili 5 menit dari Jl. Braga.",
    portfolio_url: "https://youtube.com/@senjadibraga",
    proposed_fee: 1700000,
    status: "shortlisted",
    created_at: "2026-12-23T10:00:00Z",
  },
];

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortIDR(amount: number): string {
  if (amount === 0) return "Gratis";
  if (amount >= 1000000) {
    const jt = amount / 1000000;
    return `Rp ${Number.isInteger(jt) ? jt : jt.toFixed(1).replace(".", ",")} Jt`;
  }
  return `Rp ${Math.round(amount / 1000)}rb`;
}
