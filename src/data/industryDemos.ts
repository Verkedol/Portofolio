import { GeometryKind } from "@/components/Industry3DCanvas";

export interface DemoCatalogItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  spec: string;
  badge: string;
}

export interface DemoWorkflowStage {
  step: string;
  title: string;
  detail: string;
  status: string;
}

export interface IndustryDemoConfig {
  slug: string;
  brand: string;
  industry: string;
  tagline: string;
  headlineTop: string;
  headlinePop: string;
  description: string;
  heroImage: string;
  lightMode: boolean;
  geometry: GeometryKind;
  sceneBgs: [string, string, string, string];
  primaryHex: string;
  accentHex: string;
  textHex: string;
  mutedHex: string;
  optionLabel: string;
  options: { id: string; label: string; multiplier: number }[];
  quantityLabel: string;
  catalogTitle: string;
  items: DemoCatalogItem[];
  workflowTitle: string;
  workflowSubtitle: string;
  workflowStages: DemoWorkflowStage[];
  highlights: { value: string; label: string }[];
  whatsappNumber: string;
  instagram: string;
  tiktok: string;
  website: string;
  location: string;
}

export const INDUSTRY_DEMOS: Record<string, IndustryDemoConfig> = {
  "fashion-store": {
    slug: "fashion-store",
    brand: "VELORA ATELIER",
    industry: "Fashion Boutique & Lookbook",
    tagline: "Editorial Tailoring & Capsule Wardrobe · 2026",
    headlineTop: "TIMELESS",
    headlinePop: "SILHOUETTE",
    description:
      "Web App toko baju modern dengan pengalaman 3D lookbook, pemilihan ukuran & warna real-time, keranjang instan, serta checkout langsung via WhatsApp Concierge.",
    heroImage: "/images/demo-fashion.jpg",
    lightMode: true,
    geometry: "torus",
    sceneBgs: ["#FAF6F0", "#FFFFFF", "#F5EFE6", "#181615"],
    primaryHex: "#181615",
    accentHex: "#C89B6E",
    textHex: "#181615",
    mutedHex: "#6B6259",
    optionLabel: "Pilih Ukuran (Size)",
    options: [
      { id: "S", label: "Size S", multiplier: 1 },
      { id: "M", label: "Size M", multiplier: 1 },
      { id: "L", label: "Size L", multiplier: 1 },
      { id: "XL", label: "Size XL (+Custom Fit)", multiplier: 1.08 },
    ],
    quantityLabel: "Qty",
    catalogTitle: "Koleksi Capsule Musim Ini",
    items: [
      {
        id: "f1",
        name: "Sand Linen Tailored Blazer",
        category: "Outerwear",
        price: 689000,
        unit: "pcs",
        spec: "100% Belgian Linen · Breathable",
        badge: "Best Seller",
      },
      {
        id: "f2",
        name: "Ivory Oversized Poplin Shirt",
        category: "Tops",
        price: 349000,
        unit: "pcs",
        spec: "Cotton Combed 40s · Anti-Wrinkle",
        badge: "New Drop",
      },
      {
        id: "f3",
        name: "Espresso Pleated Wide Trousers",
        category: "Bottoms",
        price: 459000,
        unit: "pcs",
        spec: "High-Waist Drape · Tailored Cut",
        badge: "Editorial Pick",
      },
      {
        id: "f4",
        name: "Champagne Knit Cardigan",
        category: "Knitwear",
        price: 419000,
        unit: "pcs",
        spec: "Fine Merino Blend · Soft Touch",
        badge: "Limited",
      },
    ],
    workflowTitle: "Smart Fitting & Instant Boutique Flow",
    workflowSubtitle: "Dari pilih lookbook hingga pengiriman same-day dalam 4 tahap otomatis",
    workflowStages: [
      {
        step: "01",
        title: "AI Size Match",
        detail: "Rekomendasi ukuran akurat berdasarkan tinggi & berat badan pelanggan.",
        status: "Akurasi 97%",
      },
      {
        step: "02",
        title: "Real-Time Stock Sync",
        detail: "Stok tiap size & warna otomatis terkunci saat masuk keranjang.",
        status: "Live Inventory",
      },
      {
        step: "03",
        title: "QRIS & Transfer Instan",
        detail: "Pembayaran otomatis terverifikasi tanpa kirim bukti manual.",
        status: "Auto-Verify",
      },
      {
        step: "04",
        title: "Same-Day Courier Track",
        detail: "Resi & notifikasi pengiriman langsung dikirim ke WhatsApp pembeli.",
        status: "Express Box",
      },
    ],
    highlights: [
      { value: "48h", label: "Free Size Exchange" },
      { value: "100%", label: "Natural Linen & Cotton" },
      { value: "24/7", label: "Auto Stock Checkout" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@velora.atelier",
    tiktok: "@velora.atelier",
    website: "velora-atelier.id",
    location: "Bandung & Jakarta Flagship",
  },

  "pet-food": {
    slug: "pet-food",
    brand: "PURRA NUTRITION",
    industry: "Artisan Cat Food & Pet Care",
    tagline: "100% Grain-Free Salmon & Taurine · Cat Nutrition HQ",
    headlineTop: "HAPPY PURRS",
    headlinePop: "REAL SALMON",
    description:
      "Web App toko makanan kucing interaktif: pilih formula sesuai usia kucing (Kitten, Adult, Hairball Care), kalkulator langganan bulanan hemat, dan pesan cepat via WA.",
    heroImage: "",
    lightMode: true,
    geometry: "sphere",
    sceneBgs: ["#FFF7ED", "#FFFFFF", "#FEF3C7", "#431407"],
    primaryHex: "#431407",
    accentHex: "#F97316",
    textHex: "#431407",
    mutedHex: "#7C2D12",
    optionLabel: "Pilih Paket Pembelian",
    options: [
      { id: "single", label: "Beli Satuan", multiplier: 1 },
      { id: "sub-monthly", label: "Langganan Bulanan (-12%)", multiplier: 0.88 },
      { id: "bundle-3", label: "Bundle 3 Pack (-18%)", multiplier: 0.82 },
    ],
    quantityLabel: "Pack",
    catalogTitle: "Formula Nutrisi Kucing Premium",
    items: [
      {
        id: "c1",
        name: "Wild Salmon & Taurine Dry 2Kg",
        category: "Adult Cat",
        price: 185000,
        unit: "pack",
        spec: "42% Real Protein · Omega 3 & 6",
        badge: "Bulu Lebat",
      },
      {
        id: "c2",
        name: "Kitten Growth Colostrum 1.5Kg",
        category: "Kitten <12 Bln",
        price: 165000,
        unit: "pack",
        spec: "DHA + Calcium · Mudah Dicerna",
        badge: "Vet Approved",
      },
      {
        id: "c3",
        name: "Hairball & Urinary Care 2Kg",
        category: "Indoor Cat",
        price: 198000,
        unit: "pack",
        spec: "Low Magnesium · Natural Fiber",
        badge: "Anti Hairball",
      },
      {
        id: "c4",
        name: "Creamy Tuna Wet Pouch (Box 12)",
        category: "Wet Food",
        price: 132000,
        unit: "box",
        spec: "No Preservatives · High Hydration",
        badge: "Favorit Anabul",
      },
    ],
    workflowTitle: "Smart Pet Diet & Auto-Refill System",
    workflowSubtitle: "Pakan selalu tiba tepat waktu sebelum mangkuk anabul kosong",
    workflowStages: [
      {
        step: "01",
        title: "Profil Usia & Ras",
        detail: "Pilih kebutuhan Kitten, Persian Longhair, atau Indoor Sterilized.",
        status: "Personalized",
      },
      {
        step: "02",
        title: "Takaran Gram Harian",
        detail: "Rekomendasi porsi makan otomatis sesuai berat badan kucing.",
        status: "Vet Formula",
      },
      {
        step: "03",
        title: "Auto-Subscription WA",
        detail: "Pengingat restock otomatis tiap 30 hari dengan diskon member.",
        status: "Hemat 18%",
      },
      {
        step: "04",
        title: "Same-Day Fresh Pack",
        detail: "Kemasan vacuum-sealed dikirim segar langsung ke rumah Anda.",
        status: "Fresh Seal",
      },
    ],
    highlights: [
      { value: "42%", label: "Real Meat & Salmon" },
      { value: "0%", label: "Grain & Pengawet" },
      { value: "4.9★", label: "Review Cat Parents" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@purra.nutrition",
    tiktok: "@purra.cats",
    website: "purra-nutrition.id",
    location: "Bandung · Pengiriman Nasional",
  },

  "electronics-store": {
    slug: "electronics-store",
    brand: "VOLTIX LABS",
    industry: "Flagship Electronics & Gadgets",
    tagline: "Authorized Tech Store · 0% Installment & Trade-In",
    headlineTop: "NEXT-GEN",
    headlinePop: "HARDWARE",
    description:
      "Web App toko elektronik & gadget flagship dengan tampilan 3D cyber-obsidian, simulasi cicilan 0% & tukar tambah instan, garansi resmi, dan checkout kilat.",
    heroImage: "",
    lightMode: false,
    geometry: "icosahedron",
    sceneBgs: ["#050810", "#070C18", "#060A14", "#04060C"],
    primaryHex: "#0f172a",
    accentHex: "#06b6d4",
    textHex: "#FFFFFF",
    mutedHex: "#94A3B8",
    optionLabel: "Skema Pembayaran / Garansi",
    options: [
      { id: "cash", label: "Cash / QRIS", multiplier: 1 },
      { id: "cicilan-12", label: "Cicilan 0% (12 Bln)", multiplier: 1 },
      { id: "care-plus", label: "+ Voltix Care 2 Thn", multiplier: 1.07 },
    ],
    quantityLabel: "Unit",
    catalogTitle: "Flagship Devices & Audio Gear",
    items: [
      {
        id: "e1",
        name: "AeroBook Pro 14 OLED M-Series",
        category: "Laptop",
        price: 22999000,
        unit: "unit",
        spec: "32GB RAM · 1TB NVMe · 120Hz OLED",
        badge: "Flagship",
      },
      {
        id: "e2",
        name: "TitanPhone 16 Ultra 512GB",
        category: "Smartphone",
        price: 18499000,
        unit: "unit",
        spec: "Titanium Frame · 200MP Periscope",
        badge: "Ready Stock",
      },
      {
        id: "e3",
        name: "Pulse ANC Studio Headphones",
        category: "Audio",
        price: 4299000,
        unit: "unit",
        spec: "Spatial Lossless · 55h Battery",
        badge: "Audiophile",
      },
      {
        id: "e4",
        name: "VisionDock 4K Thunderbolt Hub",
        category: "Accessories",
        price: 1899000,
        unit: "unit",
        spec: "140W GaN PD · Dual 4K Display",
        badge: "Pro Desk",
      },
    ],
    workflowTitle: "Smart Trade-In, 0% Cicilan & IMEI Verify",
    workflowSubtitle: "Transparansi garansi resmi & pengiriman berasuransi penuh",
    workflowStages: [
      {
        step: "01",
        title: "Cek Garansi & IMEI",
        detail: "Setiap unit tercatat nomor seri & garansi resmi Indonesia.",
        status: "100% Original",
      },
      {
        step: "02",
        title: "Estimasi Trade-In AI",
        detail: "Tukar tambah perangkat lama langsung memotong harga di keranjang.",
        status: "Instant Quote",
      },
      {
        step: "03",
        title: "Cicilan 0% 3–12 Bulan",
        detail: "Integrasi QRIS, Virtual Account, dan kartu kredit tanpa bunga.",
        status: "0% Interest",
      },
      {
        step: "04",
        title: "Kurir Khusus Berasuransi",
        detail: "Segel tamper-proof dengan perlindungan penuh hingga tangan pembeli.",
        status: "Insured",
      },
    ],
    highlights: [
      { value: "0%", label: "Cicilan s/d 12 Bulan" },
      { value: "2 Thn", label: "Garansi Resmi" },
      { value: "2 Jam", label: "Instant Delivery Kota" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@voltix.labs",
    tiktok: "@voltix.tech",
    website: "voltix-labs.id",
    location: "Bandung BEC & Jakarta",
  },

  "bengkel-motor": {
    slug: "bengkel-motor",
    brand: "APEX MOTO GARAGE",
    industry: "Smart Motorcycle Workshop & Pit Bay",
    tagline: "Digital Pit Booking · Injeksi, CVT & Performance Tuning",
    headlineTop: "PRECISION",
    headlinePop: "MOTO PIT",
    description:
      "Web App bengkel motor modern: pilih paket servis (Oli, CVT, Tune-Up Injeksi, Rem), pantau antrean Pit Bay secara real-time, estimasi biaya transparan tanpa antre lama.",
    heroImage: "/images/demo-bengkel-motor.jpg",
    lightMode: false,
    geometry: "octahedron",
    sceneBgs: ["#0E1116", "#12161E", "#151821", "#0B0D12"],
    primaryHex: "#1e293b",
    accentHex: "#f97316",
    textHex: "#FFFFFF",
    mutedHex: "#94A3B8",
    optionLabel: "Kapasitas Mesin Motor",
    options: [
      { id: "matic-110", label: "Matic / Bebek 110–125cc", multiplier: 1 },
      { id: "maxi-150", label: "Maxi / Sport 150–160cc", multiplier: 1.2 },
      { id: "big-250", label: "Sport 250cc+", multiplier: 1.55 },
    ],
    quantityLabel: "Motor",
    catalogTitle: "Menu Servis & Perawatan Motor",
    items: [
      {
        id: "bm1",
        name: "Paket Ganti Oli Full Synthetic + Cek 15 Titik",
        category: "Servis Rutin",
        price: 115000,
        unit: "paket",
        spec: "Estimasi 25 Menit · Pit Express",
        badge: "Express",
      },
      {
        id: "bm2",
        name: "Tune-Up Injeksi + Scanner ECU + Throttle Body",
        category: "Performa",
        price: 165000,
        unit: "paket",
        spec: "Estimasi 45 Menit · Tarikan Enteng",
        badge: "Best Seller",
      },
      {
        id: "bm3",
        name: "Servis CVT Lengkap + Grease High-Temp",
        category: "Transmisi Matic",
        price: 135000,
        unit: "paket",
        spec: "Hilangkan Gredek · Cek V-Belt & Roller",
        badge: "Anti Gredek",
      },
      {
        id: "bm4",
        name: "Overhaul Rem Depan-Belakang + Kuras Minyak Rem",
        category: "Safety",
        price: 125000,
        unit: "paket",
        spec: "DOT-4 Racing Fluid · Kampas Presisi",
        badge: "Safety First",
      },
    ],
    workflowTitle: "Live Pit Bay Queue & Mechanic Status",
    workflowSubtitle: "Booking slot dari rumah — datang motor langsung naik lift hidrolik",
    workflowStages: [
      {
        step: "PIT 01",
        title: "Booking Slot Online",
        detail: "Pilih jam kedatangan & paket servis, harga langsung terkunci transparan.",
        status: "Slot Tersedia",
      },
      {
        step: "PIT 02",
        title: "ECU Diagnostic Scan",
        detail: "Cek sensor injeksi, aki, dan tekanan bahan bakar digital.",
        status: "Sedang Dikerjakan",
      },
      {
        step: "PIT 03",
        title: "Notif WA Foto Part",
        detail: "Jika ada part aus, mekanik kirim foto & harga ke WA untuk persetujuan.",
        status: "No Hidden Cost",
      },
      {
        step: "DONE",
        title: "Test Ride & Garansi Servis",
        detail: "Pembayaran QRIS, riwayat servis digital tersimpan + garansi 14 hari.",
        status: "Siap Ambil ✓",
      },
    ],
    highlights: [
      { value: "25m", label: "Express Oil Pit" },
      { value: "14 Hr", label: "Garansi Servis" },
      { value: "100%", label: "Part Original" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@apexmoto.garage",
    tiktok: "@apexmoto.id",
    website: "apexmotogarage.id",
    location: "Bandung · Buka 08.00–20.00 WIB",
  },

  "bengkel-mobil": {
    slug: "bengkel-mobil",
    brand: "KRONOS AUTO WORKS",
    industry: "Modern Car Service & Detailing Center",
    tagline: "OBD-II Diagnostic · Berkala, AC, Spooring & Ceramic Coating",
    headlineTop: "EXECUTIVE",
    headlinePop: "AUTO CARE",
    description:
      "Web App bengkel mobil & detailing modern: estimasi biaya servis sesuai tipe mobil (City Car, MPV, SUV), pantau progres pengerjaan real-time, serta layanan jemput-antar unit.",
    heroImage: "",
    lightMode: false,
    geometry: "box",
    sceneBgs: ["#090E1A", "#0C1324", "#0A101E", "#060912"],
    primaryHex: "#1e293b",
    accentHex: "#e11d48",
    textHex: "#FFFFFF",
    mutedHex: "#94A3B8",
    optionLabel: "Kategori Kendaraan",
    options: [
      { id: "city", label: "City Car / Hatchback", multiplier: 1 },
      { id: "mpv", label: "MPV / Sedan", multiplier: 1.15 },
      { id: "suv", label: "SUV / Luxury Euro", multiplier: 1.38 },
    ],
    quantityLabel: "Unit",
    catalogTitle: "Layanan Servis Berkala & Detailing",
    items: [
      {
        id: "bc1",
        name: "Servis Berkala 10.000Km + Oli Full Synthetic + OBD-II",
        category: "Maintenance",
        price: 980000,
        unit: "paket",
        spec: "4L Oli + Filter + 32-Point Inspection",
        badge: "Paling Laris",
      },
      {
        id: "bc2",
        name: "Spooring 3D + Balancing 4 Roda + Nitrogen",
        category: "Kaki-Kaki",
        price: 350000,
        unit: "paket",
        spec: "Laser 3D Alignment · Setir Lurus Presisi",
        badge: "3D Laser",
      },
      {
        id: "bc3",
        name: "Flushing AC Mobil Tanpa Bongkar + Filter Kabin",
        category: "AC System",
        price: 495000,
        unit: "paket",
        spec: "Mesin Recovery Otomatis · Dingin Maksimal",
        badge: "No Bongkar",
      },
      {
        id: "bc4",
        name: "Nano Ceramic Coating 9H + Paint Correction 3-Step",
        category: "Detailing",
        price: 3250000,
        unit: "paket",
        spec: "Garansi Kilau 3 Tahun · Hydrophobic",
        badge: "Showroom Gloss",
      },
    ],
    workflowTitle: "Live Car Bay Progress & Digital Inspection",
    workflowSubtitle: "Pantau kondisi mobil Anda real-time langsung dari HP tanpa harus menunggu di bengkel",
    workflowStages: [
      {
        step: "01",
        title: "Check-In & Home Pickup",
        detail: "Antar sendiri atau driver Kronos jemput mobil di rumah/kantor Anda.",
        status: "Concierge Ready",
      },
      {
        step: "02",
        title: "OBD-II Computer Scan",
        detail: "Laporan kesehatan mesin, aki, & rem dikirim dalam bentuk PDF ke WA.",
        status: "Scan Complete",
      },
      {
        step: "03",
        title: "Bay Execution & QC",
        detail: "Dikerjakan teknisi bersertifikat dengan peralatan standar dealer resmi.",
        status: "In Progress",
      },
      {
        step: "04",
        title: "Free Wash & Delivery",
        detail: "Mobil dicuci bersih, di-steril kabin, lalu diantar kembali ke lokasi Anda.",
        status: "Ready to Drive",
      },
    ],
    highlights: [
      { value: "32 Pt", label: "Digital Inspection" },
      { value: "30 Hr", label: "Garansi Pengerjaan" },
      { value: "FREE", label: "Jemput-Antar Unit" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@kronos.autoworks",
    tiktok: "@kronos.auto",
    website: "kronos-autoworks.id",
    location: "Bandung & Jakarta Selatan",
  },

  "rental-kendaraan": {
    slug: "rental-kendaraan",
    brand: "VOYAGER FLEET",
    industry: "Premium Car & Motorbike Rental",
    tagline: "Lepas Kunci / Dengan Sopir · Antar Bandara & Hotel 24 Jam",
    headlineTop: "DRIVE ZERO",
    headlinePop: "FRICTION",
    description:
      "Web App rental mobil & motor modern: pilih armada (City Car, MPV, Executive SUV, Big Scooter), toggle Lepas Kunci atau Dengan Sopir, hitung tarif multi-hari otomatis & booking langsung via WA.",
    heroImage: "",
    lightMode: false,
    geometry: "cone",
    sceneBgs: ["#071A17", "#0A231E", "#081C18", "#051210"],
    primaryHex: "#0f3d33",
    accentHex: "#f59e0b",
    textHex: "#FFFFFF",
    mutedHex: "#A7F3D0",
    optionLabel: "Opsi Layanan Sewa",
    options: [
      { id: "lepas-kunci", label: "Lepas Kunci (24 Jam)", multiplier: 1 },
      { id: "plus-driver", label: "+ Sopir Profesional", multiplier: 1.32 },
      { id: "all-in", label: "All-In (Sopir + BBM Kota)", multiplier: 1.62 },
    ],
    quantityLabel: "Hari",
    catalogTitle: "Armada Terawat & Siap Jalan",
    items: [
      {
        id: "r1",
        name: "Toyota Innova Zenix Hybrid (7-Seater)",
        category: "Executive MPV",
        price: 750000,
        unit: "hari",
        spec: "Matic · Captain Seat · Hemat BBM",
        badge: "Corporate Pick",
      },
      {
        id: "r2",
        name: "Mitsubishi Pajero Sport / Fortuner VRZ",
        category: "Premium SUV",
        price: 1150000,
        unit: "hari",
        spec: "Diesel Turbo · Tangguh Luar Kota",
        badge: "VIP SUV",
      },
      {
        id: "r3",
        name: "Honda Brio / Raize Turbo Compact",
        category: "City Car",
        price: 375000,
        unit: "hari",
        spec: "Matic · Lincah Dalam Kota",
        badge: "Best Value",
      },
      {
        id: "r4",
        name: "Yamaha NMAX / Honda PCX 160 ABS",
        category: "Big Scooter",
        price: 145000,
        unit: "hari",
        spec: "2 Helm SNI + Jas Hujan + Phone Holder",
        badge: "Touring Ready",
      },
    ],
    workflowTitle: "Seamless 3-Minute Digital Verification",
    workflowSubtitle: "Verifikasi KTP/SIM digital cepat, unit diantar langsung ke Stasiun, Bandara, atau Hotel",
    workflowStages: [
      {
        step: "01",
        title: "Pilih Unit & Durasi",
        detail: "Cek ketersediaan armada & kalkulasi tarif otomatis tanpa biaya tersembunyi.",
        status: "Instant Rate",
      },
      {
        step: "02",
        title: "e-KYC Cepat via WA",
        detail: "Verifikasi KTP & SIM digital dalam 3 menit, kontrak sewa otomatis.",
        status: "Paperless",
      },
      {
        step: "03",
        title: "Antar ke Bandara / Hotel",
        detail: "Unit bersih, wangi, & BBM terisi diantar tepat waktu ke titik jemput Anda.",
        status: "On-Time Delivery",
      },
      {
        step: "04",
        title: "24/7 Road Assistance",
        detail: "Dukungan darurat & unit pengganti siap siaga sepanjang perjalanan.",
        status: "Full Insurance",
      },
    ],
    highlights: [
      { value: "2024+", label: "Armada Tahun Muda" },
      { value: "24/7", label: "Antar Stasiun/Bandara" },
      { value: "100%", label: "Unit Asuransi All-Risk" },
    ],
    whatsappNumber: "6283177037431",
    instagram: "@voyager.fleet",
    tiktok: "@voyager.rental",
    website: "voyager-fleet.id",
    location: "Bandung · Stasiun Whoosh & Bandara",
  },
};
