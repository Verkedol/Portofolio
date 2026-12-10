export interface PaxPrice {
  pax: number;
  bandung: number;
  jabodetabek: number;
}

export interface TourPackage {
  id: string;
  duration: "1D" | "2D1N";
  code: string;
  name: string;
  subtitle: string;
  highlight: string;
  activities: string[];
  itinerary: { day: string; items: string[] }[];
  prices: PaxPrice[];
}

export const ASTRAJINGGA_PACKAGES: TourPackage[] = [
  {
    id: "1d-op1",
    duration: "1D",
    code: "OPTIONAL TOUR 1",
    name: "Fun Games Rafting",
    subtitle: "One Day Outbound & Rafting Sungai Palayangan 5Km",
    highlight: "Best Value Team Bonding",
    activities: ["Fun Games & Ice Breaking", "Rafting Sungai Palayangan 5Km", "Perahu Situ Cileunca"],
    itinerary: [
      {
        day: "Hari 1 · Pangalengan Bandung Selatan",
        items: [
          "Penjemputan (Bandung 07.00 WIB / Jabodetabek 05.00 WIB) bersama perwakilan Astrajingga Tour Organizer",
          "Perjalanan menuju Pangalengan, Bandung Selatan (1400–1500 Mdpl)",
          "Full Day Outbound Activity: Fun Games & Team Bonding",
          "Istirahat & Makan Siang di tepi Danau Situ Cileunca",
          "Lanjut Adventure: Rafting Sungai Palayangan 5Km bersama River Guide & Team Rescue",
          "15.00 WIB — Selesai outbound, bilas, perjalanan pulang & transit oleh-oleh khas Bandung",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 450000, jabodetabek: 495000 },
      { pax: 25, bandung: 430000, jabodetabek: 459000 },
      { pax: 30, bandung: 410000, jabodetabek: 430000 },
      { pax: 35, bandung: 385000, jabodetabek: 410000 },
      { pax: 40, bandung: 395000, jabodetabek: 415000 },
      { pax: 45, bandung: 380000, jabodetabek: 399000 },
      { pax: 50, bandung: 370000, jabodetabek: 385000 },
      { pax: 55, bandung: 360000, jabodetabek: 375000 },
    ],
  },
  {
    id: "1d-op2",
    duration: "1D",
    code: "OPTIONAL TOUR 2",
    name: "Adventure Rafting",
    subtitle: "Flying Fox Lintas Danau 200m, Paintball War & Rafting",
    highlight: "Adrenaline Favorite",
    activities: [
      "Flying Fox Lintas Danau 200m",
      "Paintball War 40 Peluru",
      "Rafting Sungai Palayangan 5Km",
    ],
    itinerary: [
      {
        day: "Hari 1 · Pangalengan Bandung Selatan",
        items: [
          "Penjemputan peserta & perjalanan menuju kawasan wisata Pangalengan",
          "Full Day Outbound: Flying Fox Lintas Danau 200m & Paintball War 40 Peluru",
          "Istirahat & Makan Siang bersama di Aula Gazebo",
          "Lanjut Rafting Sungai Palayangan 5Km dengan perlengkapan lengkap",
          "16.00 WIB — Bilas, perjalanan pulang & transit oleh-oleh khas Bandung",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 480000, jabodetabek: 525000 },
      { pax: 25, bandung: 460000, jabodetabek: 489000 },
      { pax: 30, bandung: 440000, jabodetabek: 460000 },
      { pax: 35, bandung: 405000, jabodetabek: 440000 },
      { pax: 40, bandung: 425000, jabodetabek: 445000 },
      { pax: 45, bandung: 420000, jabodetabek: 430000 },
      { pax: 50, bandung: 399000, jabodetabek: 415000 },
      { pax: 55, bandung: 390000, jabodetabek: 405000 },
    ],
  },
  {
    id: "1d-op3",
    duration: "1D",
    code: "OPTIONAL TOUR 3",
    name: "Gathering Rafting",
    subtitle: "All-In Corporate Gathering: Team Building, Flying Fox, Paintball & Rafting",
    highlight: "Most Complete 1-Day",
    activities: [
      "Team Building & Fun Games",
      "Flying Fox Lintas Danau 200m",
      "Paintball War 40 Peluru",
      "Rafting Sungai Palayangan 5Km",
    ],
    itinerary: [
      {
        day: "Hari 1 · Pangalengan Bandung Selatan",
        items: [
          "Penjemputan & perjalanan menuju Pangalengan bersama Tour Leader Astrajingga",
          "Sesi Pagi: Team Building & Fun Games (dengan Instruktur & Fasilitator) + Flying Fox Lintas Danau 200m",
          "Istirahat & Makan Siang bersama",
          "Sesi Siang: Paintball War 40 Peluru + Rafting Sungai Palayangan 5Km",
          "16.00 WIB — Bilas, dokumentasi grup & drone, perjalanan pulang via oleh-oleh khas Bandung",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 570000, jabodetabek: 615000 },
      { pax: 25, bandung: 550000, jabodetabek: 580000 },
      { pax: 30, bandung: 430000, jabodetabek: 550000 },
      { pax: 35, bandung: 495000, jabodetabek: 530000 },
      { pax: 40, bandung: 515000, jabodetabek: 535000 },
      { pax: 45, bandung: 510000, jabodetabek: 520000 },
      { pax: 50, bandung: 490000, jabodetabek: 505000 },
      { pax: 55, bandung: 480000, jabodetabek: 495000 },
    ],
  },
  {
    id: "2d-op1",
    duration: "2D1N",
    code: "2D1N · OPTIONAL TOUR 1",
    name: "Camping Rafting",
    subtitle: "Glamping Tepi Danau, Rafting 5Km, Api Unggun & Jagung Bakar",
    highlight: "Lakeside Glamping",
    activities: [
      "Glamping Tent Resort (4 Pax/Kamar)",
      "Rafting Sungai Palayangan 5Km",
      "Api Unggun & Jagung Bakar",
      "Free Program Tepi Danau",
    ],
    itinerary: [
      {
        day: "Day 1 · Outbound & Lakeside Night",
        items: [
          "Penjemputan & perjalanan menuju Pangalengan Bandung Selatan",
          "Full Day Outbound: Rafting Sungai Palayangan 5Km & Makan Siang",
          "Menikmati suasana sore & sunset di pinggir Danau Situ Cileunca",
          "Makan Malam bersama, Api Unggun & Jagung Bakar, Free Flow Teh & Kopi, Overnight di Glamping Tent",
        ],
      },
      {
        day: "Day 2 · Morning Breeze & Leisure",
        items: [
          "Sarapan pagi di Resort dengan udara pegunungan 1400–1500 Mdpl",
          "Free Program: Bersantai di tepi danau, mancing, atau opsional ATV & Kayaking",
          "Makan Siang di Resort, check-out & perjalanan pulang",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 720000, jabodetabek: 780000 },
      { pax: 25, bandung: 695000, jabodetabek: 755000 },
      { pax: 30, bandung: 650000, jabodetabek: 699000 },
      { pax: 35, bandung: 620000, jabodetabek: 660000 },
      { pax: 40, bandung: 650000, jabodetabek: 685000 },
      { pax: 45, bandung: 625000, jabodetabek: 655000 },
      { pax: 50, bandung: 605000, jabodetabek: 630000 },
      { pax: 55, bandung: 588000, jabodetabek: 615000 },
    ],
  },
  {
    id: "2d-op2",
    duration: "2D1N",
    code: "2D1N · OPTIONAL TOUR 2",
    name: "Adventure Rafting 2D1N",
    subtitle: "Glamping, Flying Fox, Paintball War, Rafting & Api Unggun",
    highlight: "Action + Glamping",
    activities: [
      "Flying Fox Lintas Danau 200m",
      "Paintball War 40 Peluru",
      "Rafting Sungai Palayangan 5Km",
      "Glamping + Api Unggun & Jagung Bakar",
    ],
    itinerary: [
      {
        day: "Day 1 · Full Adrenaline & Bonfire",
        items: [
          "Penjemputan & perjalanan menuju Pangalengan Bandung Selatan",
          "Flying Fox Lintas Danau & Paintball War 40 Peluru, dilanjut Makan Siang",
          "Rafting Sungai Palayangan 5Km (selesai ±16.00 WIB)",
          "Santai sore di tepi danau, Makan Malam, Api Unggun & Jagung Bakar, Overnight",
        ],
      },
      {
        day: "Day 2 · Resort Morning & Check-Out",
        items: [
          "Sarapan pagi di Resort & Free Program tepi danau (opsional ATV / Kayaking)",
          "Makan Siang di Resort, persiapan pulang & check-out",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 800000, jabodetabek: 860000 },
      { pax: 25, bandung: 775000, jabodetabek: 835000 },
      { pax: 30, bandung: 730000, jabodetabek: 780000 },
      { pax: 35, bandung: 700000, jabodetabek: 740000 },
      { pax: 40, bandung: 730000, jabodetabek: 765000 },
      { pax: 45, bandung: 705000, jabodetabek: 735000 },
      { pax: 50, bandung: 685000, jabodetabek: 710000 },
      { pax: 55, bandung: 669000, jabodetabek: 695000 },
    ],
  },
  {
    id: "2d-op3",
    duration: "2D1N",
    code: "2D1N · OPTIONAL TOUR 3",
    name: "Gathering Rafting 2D1N",
    subtitle: "Flagship Corporate Gathering: Full Outbound + Live Music Electone",
    highlight: "Flagship Corporate Choice",
    activities: [
      "Paintball War 40 Peluru & Rafting 5Km",
      "Team Building, Fun Games & Flying Fox",
      "Api Unggun, Jagung Bakar & Live Music Electone",
      "Free Hadiah Hiburan & Dokumentasi Drone",
    ],
    itinerary: [
      {
        day: "Day 1 · Adventure & Gala Night",
        items: [
          "Penjemputan & perjalanan menuju Pangalengan Bandung Selatan",
          "Paintball War 40 Peluru, Makan Siang, dilanjut Rafting Sungai Palayangan 5Km",
          "Menikmati sore di Danau Pangalengan & Makan Malam bersama",
          "Api Unggun & Jagung Bakar ditemani Live Music Electone + Hadiah Hiburan, Overnight",
        ],
      },
      {
        day: "Day 2 · Team Building & Flying Fox",
        items: [
          "Sarapan pagi di Resort",
          "Full Day Outbound: Team Building & Fun Games + Flying Fox Lintas Danau",
          "Makan Siang, bilas, check-out & perjalanan pulang",
        ],
      },
    ],
    prices: [
      { pax: 20, bandung: 985000, jabodetabek: 1045000 },
      { pax: 25, bandung: 960000, jabodetabek: 1020000 },
      { pax: 30, bandung: 915000, jabodetabek: 965000 },
      { pax: 35, bandung: 885000, jabodetabek: 925000 },
      { pax: 40, bandung: 915000, jabodetabek: 950000 },
      { pax: 45, bandung: 890000, jabodetabek: 920000 },
      { pax: 50, bandung: 870000, jabodetabek: 895000 },
      { pax: 55, bandung: 855000, jabodetabek: 880000 },
    ],
  },
];

export const OPTIONAL_ADDONS = [
  {
    id: "kambing-guling",
    name: "Kambing Guling Siap Makan",
    unit: "ekor (35–40 pax · 10–11 kg)",
    price: 3500000,
  },
  {
    id: "ayam-bakar",
    name: "Ayam Bakar Siap Makan",
    unit: "ekor",
    price: 85000,
  },
  {
    id: "kayaking",
    name: "Kayaking Situ Cileunca",
    unit: "jam",
    price: 200000,
  },
];

export const INCLUDED_FACILITIES = [
  "Transportasi Sesuai Kapasitas (Tol, Parkir, BBM)",
  "Tiket Masuk Destinasi Wisata & Perahu Situ Cileunca",
  "Makan Selama Tour Sesuai Program + Snack & Welcome Drink",
  "Set Rafting Sungai Palayangan 5Km + River Guide & Team Rescue",
  "Set Paintball War 40 Peluru & Flying Fox (OP 2 & OP 3)",
  "Team Building, Fun Games, Alat, Instruktur & Fasilitator (OP 1 & OP 3)",
  "Profesional Photo & Videographer + Video Drone",
  "Dokumentasi Soft File + Cetak Berbingkai R12 (2D1N)",
  "Spanduk Perjalanan, Backdrop Aula, Sound System & Gazebo",
  "Asuransi, P3K Standar, Tour Leader & Driver Service",
  "Free Api Unggun, Jagung Bakar, Free Flow Teh & Kopi (2D1N)",
  "Free Live Music Electone & Hadiah Hiburan (2D1N OP 3)",
];
