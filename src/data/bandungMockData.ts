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
    slug: "senja-di-braga-trio",
    profile_id: "11111111-1111-4111-8111-000000000011",
    entity_type: "band",
    stage_name: "Senja di Braga Trio",
    tagline: "Band Akustik Folk & Indie Bandung · Kafe Heritage & Intimate Wedding",
    category: "Band",
    genres: ["Akustik", "Indie", "Pop"],
    area: "Bandung Pusat & Braga",
    base_price: 1800000,
    rating: 4.9,
    review_count: 42,
    years_active: 5,
    completed_gigs: 168,
    video_url: "https://www.youtube.com/embed/lTRiuFIWV54?rel=0",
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
          "Formasi Kuartet + Bass / Saxophone",
          "Mini PA System opsional untuk 100 pax",
          "Setlist custom pernikahan / brand",
        ],
      },
    ],
    bio: "Trio akustik asal Jalan Braga yang rutin mengisi coffee shop heritage, intimate wedding Lembang, dan peluncuran brand lokal Bandung.",
    extended_bio:
      "Terbentuk di koridor Jalan Braga sejak 2021, Senja di Braga Trio dikenal lewat aransemen akustik yang hangat, dinamis, dan akrab dengan audiens. Kami terbiasa mengisi sesi sore hingga malam di kedai kopi Bandung Pusat, resepsi intimate outdoor di hutan pinus Lembang, serta brand activation kreatif di seluruh Bandung Raya.",
    members: [
      { name: "Bagas Mahendra", role: "Lead Vocal & Acoustic Guitar" },
      { name: "Salsa Nabila", role: "Harmony Vocal & Keys" },
      { name: "Dimas Prawira", role: "Cajon, Percussion & Backing Vocal" },
    ],
    technical_rider: [
      "Minimal 2 mic vokal kondensor / dinamis + stand",
      "2 line DI-Box untuk gitar akustik & keyboard",
      "1 speaker monitor lantai menghadap panggung",
      "Akses listrik 1000W stabil di area panggung",
    ],
    social_links: {
      instagram: {
        handle: "@senjadibraga",
        url: "https://instagram.com/senjadibraga",
        followers: "18,4K",
      },
      tiktok: {
        handle: "@senjadibraga.live",
        url: "https://tiktok.com/@senjadibraga.live",
        followers: "34,2K",
      },
      youtube: {
        handle: "Senja di Braga Official",
        url: "https://youtube.com/@senjadibraga",
        followers: "12,1K",
      },
      facebook: {
        handle: "Senja di Braga Music",
        url: "https://facebook.com/senjadibragamusic",
        followers: "6,8K",
      },
    },
    media_catalog: [
      {
        id: "m-sdb-1",
        title: "Live Acoustic Session — Kopi Braga Courtyard",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=lTRiuFIWV54",
        embed_url: "https://www.youtube.com/embed/lTRiuFIWV54?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=85",
        venue_note: "Braga Courtyard · Full Set",
        duration: "04:18",
      },
      {
        id: "m-sdb-2",
        title: "Highlight Intimate Wedding Lembang (Reel)",
        platform: "instagram",
        source_url: "https://www.instagram.com/reel/C8xDemoBraga/",
        embed_url: "https://www.instagram.com/reel/C8xDemoBraga/embed",
        thumbnail:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
        venue_note: "Pine Forest Cikole · 150 Pax",
        duration: "00:58",
        is_vertical: true,
      },
      {
        id: "m-sdb-3",
        title: "Crowd Sing-Along Jumat Malam Jl. Braga",
        platform: "tiktok",
        source_url: "https://www.tiktok.com/@senjadibraga.live/video/7341928371928371928",
        embed_url: "https://www.tiktok.com/embed/v2/7341928371928371928",
        thumbnail:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
        venue_note: "Kedai Rupa Braga · 210K Views",
        duration: "00:42",
        is_vertical: true,
      },
      {
        id: "m-sdb-4",
        title: "Studio Unplugged Medley — Indie Bandung",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=neV3EPgvZ3g",
        embed_url: "https://www.youtube.com/embed/neV3EPgvZ3g?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
        venue_note: "Studio Recording Dago",
        duration: "06:12",
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=85",
    is_verified: true,
    highlight_tag: "Favorit Kafe Braga",
  },
  {
    id: "22222222-2222-4222-8222-000000000002",
    slug: "nadia-larasati",
    profile_id: "11111111-1111-4111-8111-000000000012",
    entity_type: "personal",
    stage_name: "Nadia Larasati",
    tagline: "Soloist Jazz & Soul Vocalist · Hotel Lounge, Akad & Gala Dinner",
    category: "Penyanyi",
    genres: ["Jazz", "Pop", "Akustik"],
    area: "Dago & Ciumbuleuit",
    base_price: 1500000,
    rating: 5.0,
    review_count: 31,
    years_active: 6,
    completed_gigs: 145,
    video_url: "https://www.youtube.com/embed/neV3EPgvZ3g?rel=0",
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
    extended_bio:
      "Nadia Larasati adalah vokalis solo asal Dago dengan warna suara lembut bergaya jazz kontemporer dan pop ballad. Sering dipercaya mengisi resepsi hotel kawasan Dago Pakar, Ciumbuleuit, hingga jamuan makan malam korporat eksklusif.",
    technical_rider: [
      "1 wireless microphone kualitas vokal (Shure Beta58 / setara)",
      "1 kabel input stereo 3.5mm / XLR untuk minus-one",
      "Ruang ganti / waiting room bersih sebelum tampil",
    ],
    social_links: {
      instagram: {
        handle: "@nadialarasati.vocal",
        url: "https://instagram.com/nadialarasati.vocal",
        followers: "24,6K",
      },
      tiktok: {
        handle: "@nadialarasati.jazz",
        url: "https://tiktok.com/@nadialarasati.jazz",
        followers: "41,8K",
      },
      youtube: {
        handle: "Nadia Larasati Sessions",
        url: "https://youtube.com/@nadialarasati",
        followers: "9,4K",
      },
      facebook: {
        handle: "Nadia Larasati Music",
        url: "https://facebook.com/nadialarasatimusic",
        followers: "4,2K",
      },
    },
    media_catalog: [
      {
        id: "m-nl-1",
        title: "Jazz Lounge Performance — Dago Pakar Rooftop",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=neV3EPgvZ3g",
        embed_url: "https://www.youtube.com/embed/neV3EPgvZ3g?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85",
        venue_note: "Hotel Lounge Dago Atas",
        duration: "05:04",
      },
      {
        id: "m-nl-2",
        title: "Wedding Entrance Vocal Cover (Reel)",
        platform: "instagram",
        source_url: "https://www.instagram.com/reel/C8xNadiaJazz/",
        embed_url: "https://www.instagram.com/reel/C8xNadiaJazz/embed",
        thumbnail:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
        venue_note: "Resepsi Ballroom Bandung",
        duration: "01:02",
        is_vertical: true,
      },
      {
        id: "m-nl-3",
        title: "Behind The Mic — Soundcheck Gala Dinner",
        platform: "tiktok",
        source_url: "https://www.tiktok.com/@nadialarasati.jazz/video/7355123456789012345",
        embed_url: "https://www.tiktok.com/embed/v2/7355123456789012345",
        thumbnail:
          "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",
        venue_note: "Ciumbuleuit · 98K Views",
        duration: "00:36",
        is_vertical: true,
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=85",
    is_verified: true,
    highlight_tag: "Top Rated 5.0",
  },
  {
    id: "22222222-2222-4222-8222-000000000003",
    slug: "raka-pratama-mc",
    profile_id: "11111111-1111-4111-8111-000000000013",
    entity_type: "personal",
    stage_name: "Raka Pratama MC",
    tagline: "Master of Ceremony Bilingual (ID/EN) · Wedding, Corporate & Summit",
    category: "MC",
    genres: ["Pop", "Top 40"],
    area: "Setiabudi & Lembang",
    base_price: 2200000,
    rating: 4.9,
    review_count: 64,
    years_active: 8,
    completed_gigs: 310,
    video_url: "https://www.youtube.com/embed/f02mOEt11OQ?rel=0",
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
    extended_bio:
      "Dengan pengalaman lebih dari 300 panggung selama 8 tahun di Bandung Raya & Jakarta, Raka Pratama menghadirkan pembawaan yang hangat, artikulatif, dan sigap membaca energi ruangan. Mampu memandu prosesi adat Sunda/nasional maupun resepsi internasional berbahasa Inggris.",
    technical_rider: [
      "1 handheld wireless mic utama + 1 mic cadangan",
      "Cue card / final rundown H-2 sebelum acara",
      "Koordinasi stage manager atau LO WO di hari-H",
    ],
    social_links: {
      instagram: {
        handle: "@rakapratama.mc",
        url: "https://instagram.com/rakapratama.mc",
        followers: "31,2K",
      },
      tiktok: {
        handle: "@rakamcbandung",
        url: "https://tiktok.com/@rakamcbandung",
        followers: "58,9K",
      },
      youtube: {
        handle: "Raka Pratama Host",
        url: "https://youtube.com/@rakapratamahost",
        followers: "14,5K",
      },
      facebook: {
        handle: "Raka Pratama Official MC",
        url: "https://facebook.com/rakapratamamc",
        followers: "8,1K",
      },
    },
    media_catalog: [
      {
        id: "m-rp-1",
        title: "Showreel MC Bilingual — Corporate Summit Bandung",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=f02mOEt11OQ",
        embed_url: "https://www.youtube.com/embed/f02mOEt11OQ?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
        venue_note: "Trans Convention & Dago",
        duration: "03:45",
      },
      {
        id: "m-rp-2",
        title: "Momen Kirab & Toast Wedding Lembang (Reel)",
        platform: "instagram",
        source_url: "https://www.instagram.com/reel/C8xRakaWedding/",
        embed_url: "https://www.instagram.com/reel/C8xRakaWedding/embed",
        thumbnail:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
        venue_note: "Villa Kayu Pinus Lembang",
        duration: "00:54",
        is_vertical: true,
      },
      {
        id: "m-rp-3",
        title: "Ice Breaking 400 Peserta Outing Kantor",
        platform: "tiktok",
        source_url: "https://www.tiktok.com/@rakamcbandung/video/7366123456789012345",
        embed_url: "https://www.tiktok.com/embed/v2/7366123456789012345",
        thumbnail:
          "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=85",
        venue_note: "Setiabudi · 145K Views",
        duration: "00:47",
        is_vertical: true,
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1800&q=85",
    is_verified: true,
    highlight_tag: "Bilingual ID/EN",
  },
  {
    id: "22222222-2222-4222-8222-000000000004",
    slug: "dj-keiko-vance",
    profile_id: "11111111-1111-4111-8111-000000000014",
    entity_type: "personal",
    stage_name: "DJ Keiko Vance",
    tagline: "Open-Format & Nu-Disco DJ · Rooftop Lounge & Wedding After-Party",
    category: "DJ",
    genres: ["Top 40", "Pop", "Indie"],
    area: "Dago & Ciumbuleuit",
    base_price: 2750000,
    rating: 4.8,
    review_count: 27,
    years_active: 4,
    completed_gigs: 112,
    video_url: "https://www.youtube.com/embed/n61ULEU7CO0?rel=0",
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
    extended_bio:
      "DJ Keiko Vance mengkurasi perpaduan City Pop Jepang, Nu-Disco, R&B 2000an, hingga Top 40 modern yang mudah dinikmati segala usia — ideal untuk transisi senja di rooftop Dago maupun after-party pernikahan yang elegan tanpa terlalu bising.",
    technical_rider: [
      "Meja DJ kokoh tinggi 90–100cm dengan akses listrik",
      "Line input stereo XLR ke mixer FOH venue",
      "1 speaker booth monitor khusus DJ",
    ],
    social_links: {
      instagram: {
        handle: "@keikovance.dj",
        url: "https://instagram.com/keikovance.dj",
        followers: "22,9K",
      },
      tiktok: {
        handle: "@djkeikovance",
        url: "https://tiktok.com/@djkeikovance",
        followers: "67,4K",
      },
      youtube: {
        handle: "Keiko Vance Mixes",
        url: "https://youtube.com/@keikovance",
        followers: "11,3K",
      },
      facebook: {
        handle: "DJ Keiko Vance",
        url: "https://facebook.com/djkeikovance",
        followers: "5,1K",
      },
    },
    media_catalog: [
      {
        id: "m-kv-1",
        title: "Sunset City-Pop & Nu-Disco Mix — Dago Pakar",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=n61ULEU7CO0",
        embed_url: "https://www.youtube.com/embed/n61ULEU7CO0?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=85",
        venue_note: "Awan Langit Rooftop · Full Set",
        duration: "14:22",
      },
      {
        id: "m-kv-2",
        title: "Wedding After-Party Mashup Drop (TikTok)",
        platform: "tiktok",
        source_url: "https://www.tiktok.com/@djkeikovance/video/7377123456789012345",
        embed_url: "https://www.tiktok.com/embed/v2/7377123456789012345",
        thumbnail:
          "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=85",
        venue_note: "Bandung Utara · 310K Views",
        duration: "00:39",
        is_vertical: true,
      },
      {
        id: "m-kv-3",
        title: "Rooftop Transition Reel — Ciumbuleuit",
        platform: "instagram",
        source_url: "https://www.instagram.com/reel/C8xKeikoMix/",
        embed_url: "https://www.instagram.com/reel/C8xKeikoMix/embed",
        thumbnail:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
        venue_note: "Brand Launch Party",
        duration: "00:48",
        is_vertical: true,
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1800&q=85",
    is_verified: true,
    highlight_tag: "After-Party Specialist",
  },
  {
    id: "22222222-2222-4222-8222-000000000005",
    slug: "parahyangan-symphony",
    profile_id: "11111111-1111-4111-8111-000000000015",
    entity_type: "band",
    stage_name: "Parahyangan Symphony",
    tagline: "Full Band Wedding & Gala 6–7 Personel · Repertoar 300+ Lagu",
    category: "Band",
    genres: ["Top 40", "Jazz", "Pop"],
    area: "Buahbatu & Bandung Selatan",
    base_price: 4800000,
    rating: 5.0,
    review_count: 53,
    years_active: 7,
    completed_gigs: 230,
    video_url: "https://www.youtube.com/embed/neV3EPgvZ3g?rel=0",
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
    extended_bio:
      "Parahyangan Symphony beranggotakan musisi sesi profesional Bandung yang solid membawakan suasana elegan untuk grand ballroom wedding, awarding night perusahaan, dan gala dinner kenegaraan. Lengkap dengan 2 vokalis serta opsi saxophone.",
    members: [
      { name: "Farhan Wijaya", role: "Male Lead Vocal" },
      { name: "Clarissa Putri", role: "Female Lead Vocal" },
      { name: "Reza Kurnia", role: "Keyboard & Music Director" },
      { name: "Kevin Santoso", role: "Electric & Acoustic Guitar" },
      { name: "Aldi Firmansyah", role: "Bass Guitar" },
      { name: "Yogi Pratama", role: "Drums & Percussion" },
    ],
    technical_rider: [
      "Sound system FOH minimal 5.000 Watt + mixer digital 16 channel",
      "Drum kit akustik / elektrik + ampli bass & gitar",
      "Minimal 3 floor monitor untuk vokal & rhythm section",
    ],
    social_links: {
      instagram: {
        handle: "@parahyangansymphony",
        url: "https://instagram.com/parahyangansymphony",
        followers: "29,5K",
      },
      tiktok: {
        handle: "@parahyangansymphony",
        url: "https://tiktok.com/@parahyangansymphony",
        followers: "21,0K",
      },
      youtube: {
        handle: "Parahyangan Symphony Band",
        url: "https://youtube.com/@parahyangansymphony",
        followers: "16,7K",
      },
      facebook: {
        handle: "Parahyangan Symphony Wedding",
        url: "https://facebook.com/parahyangansymphony",
        followers: "9,3K",
      },
    },
    media_catalog: [
      {
        id: "m-ps-1",
        title: "Full Band Gala & Wedding Medley — Ballroom Bandung",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=neV3EPgvZ3g",
        embed_url: "https://www.youtube.com/embed/neV3EPgvZ3g?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
        venue_note: "Grand Ballroom Buahbatu",
        duration: "07:15",
      },
      {
        id: "m-ps-2",
        title: "Saxophone Entrance Procession (Reel)",
        platform: "instagram",
        source_url: "https://www.instagram.com/reel/C8xParahyangan/",
        embed_url: "https://www.instagram.com/reel/C8xParahyangan/embed",
        thumbnail:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
        venue_note: "Wedding 600 Pax",
        duration: "01:10",
        is_vertical: true,
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=85",
    is_verified: true,
    highlight_tag: "Full Band Wedding",
  },
  {
    id: "22222222-2222-4222-8222-000000000006",
    slug: "antapani-koplo-collective",
    profile_id: "11111111-1111-4111-8111-000000000016",
    entity_type: "band",
    stage_name: "Antapani Koplo Collective",
    tagline: "Band Pop Sunda & Modern Koplo · Pensi, Festival & Family Gathering",
    category: "Band",
    genres: ["Dangdut", "Pop", "Top 40"],
    area: "Antapani & Bandung Timur",
    base_price: 3500000,
    rating: 4.9,
    review_count: 38,
    years_active: 4,
    completed_gigs: 134,
    video_url: "https://www.youtube.com/embed/lTRiuFIWV54?rel=0",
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
    extended_bio:
      "Berawal dari komunitas musik Bandung Timur, Antapani Koplo Collective dikenal sebagai penutup acara paling pecah untuk pensi kampus, outing perusahaan, hingga festival kuliner Cimahi–Bandung dengan aransemen rapi dan ramah keluarga.",
    members: [
      { name: "Kang Asep Rian", role: "Lead Vocal & Crowd Hype" },
      { name: "Teh Rina Maulida", role: "Female Vocal" },
      { name: "Deden Kusuma", role: "Kendang & Rampak Percussion" },
      { name: "Ilham Nugraha", role: "Keyboard & Synth" },
      { name: "Fajar Hidayat", role: "Guitar & Bass" },
    ],
    technical_rider: [
      "Sound system panggung minimal 5.000W + subwoofer",
      "2 mic khusus kendang / perkusi + 2 mic wireless vokal",
      "Panggung rata minimal 4×6 meter",
    ],
    social_links: {
      instagram: {
        handle: "@antapanikoplo",
        url: "https://instagram.com/antapanikoplo",
        followers: "26,1K",
      },
      tiktok: {
        handle: "@antapanikoplo.bdg",
        url: "https://tiktok.com/@antapanikoplo.bdg",
        followers: "92,5K",
      },
      youtube: {
        handle: "Antapani Koplo Live",
        url: "https://youtube.com/@antapanikoplo",
        followers: "19,8K",
      },
      facebook: {
        handle: "Antapani Koplo Collective",
        url: "https://facebook.com/antapanikoplo",
        followers: "11,4K",
      },
    },
    media_catalog: [
      {
        id: "m-ak-1",
        title: "Closing Festival Bandung Timur — Full Crowd",
        platform: "youtube",
        source_url: "https://www.youtube.com/watch?v=lTRiuFIWV54",
        embed_url: "https://www.youtube.com/embed/lTRiuFIWV54?rel=0",
        thumbnail:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=85",
        venue_note: "Festival Komunitas Antapani",
        duration: "08:20",
      },
      {
        id: "m-ak-2",
        title: "Sing-Along Pop Sunda × Koplo (TikTok Viral)",
        platform: "tiktok",
        source_url: "https://www.tiktok.com/@antapanikoplo.bdg/video/7388123456789012345",
        embed_url: "https://www.tiktok.com/embed/v2/7388123456789012345",
        thumbnail:
          "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=85",
        venue_note: "Technopark Cimahi · 480K Views",
        duration: "00:51",
        is_vertical: true,
      },
    ],
    cover_image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85",
    banner_image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=85",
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
