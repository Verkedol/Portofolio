-- =============================================================================
-- PanggungHub Bandung — Seed Data Khusus Bandung Raya
-- (6 Talent, 4 EO/WO, 4 Acara Publik, 4 Open Gig di Braga, Dago, Lembang,
--  Cimahi, Buahbatu, dan Antapani)
-- Catatan: Jalankan setelah schema.sql. Untuk seeding lokal tanpa auth.users,
-- buat akun demo melalui Supabase Auth terlebih dahulu atau gunakan script
-- seed di lingkungan development.
-- =============================================================================

-- Contoh Seed IDs (UUID deterministik untuk referensi lintas tabel)
-- Profiles:
--   11111111-1111-4111-8111-000000000001 : Client Demo (Kopi Braga Heritage)
--   11111111-1111-4111-8111-000000000011..16 : 6 Talent Bandung Raya
--   11111111-1111-4111-8111-000000000021..24 : 4 EO & WO Bandung Raya

-- Pastikan auth.users demo tersedia sebelum insert profiles pada instance Supabase baru:
insert into auth.users (id, email)
values
  ('11111111-1111-4111-8111-000000000001', 'klien@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000011', 'senjadibraga@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000012', 'nadiaputri@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000013', 'rakapratama@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000014', 'djkeiko@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000015', 'parahyangan@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000016', 'antapanigroove@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000021', 'kiranawedding@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000022', 'bragakreasi@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000023', 'lembangsummit@panggunghub.id'),
  ('11111111-1111-4111-8111-000000000024', 'cimahistage@panggunghub.id')
on conflict (id) do nothing;

insert into public.profiles (id, full_name, role, area, avatar_url, whatsapp, is_verified)
values
  ('11111111-1111-4111-8111-000000000001', 'Rizal Fadhilah (Kopi Braga)', 'client', 'Bandung Pusat & Braga', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', '+628122011001', true),
  ('11111111-1111-4111-8111-000000000011', 'Senja di Braga Trio', 'talent', 'Bandung Pusat & Braga', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80', '+628122011011', true),
  ('11111111-1111-4111-8111-000000000012', 'Nadia Larasati', 'talent', 'Dago & Ciumbuleuit', 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80', '+628122011012', true),
  ('11111111-1111-4111-8111-000000000013', 'Raka Pratama MC', 'talent', 'Setiabudi & Lembang', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80', '+628122011013', true),
  ('11111111-1111-4111-8111-000000000014', 'DJ Keiko Vance', 'talent', 'Dago & Ciumbuleuit', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80', '+628122011014', true),
  ('11111111-1111-4111-8111-000000000015', 'Parahyangan Symphony Band', 'talent', 'Buahbatu & Bandung Selatan', 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80', '+628122011015', true),
  ('11111111-1111-4111-8111-000000000016', 'Antapani Koplo Collective', 'talent', 'Antapani & Bandung Timur', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80', '+628122011016', true),
  ('11111111-1111-4111-8111-000000000021', 'Kirana Pine Wedding & Event', 'eo_wo', 'Setiabudi & Lembang', 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', '+628122011021', true),
  ('11111111-1111-4111-8111-000000000022', 'Braga Kreasi Live', 'eo_wo', 'Bandung Pusat & Braga', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80', '+628122011022', true),
  ('11111111-1111-4111-8111-000000000023', 'Dago Summit Corporate EO', 'eo_wo', 'Dago & Ciumbuleuit', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80', '+628122011023', true),
  ('11111111-1111-4111-8111-000000000024', 'Cimahi Stage Production', 'eo_wo', 'Cimahi', 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=800&q=80', '+628122011024', true)
on conflict (id) do nothing;

-- 6 TALENTS BANDUNG RAYA
insert into public.talents (id, profile_id, stage_name, category, genres, base_price, rating, review_count, video_url, packages, bio, cover_image)
values
  (
    '22222222-2222-4222-8222-000000000001',
    '11111111-1111-4111-8111-000000000011',
    'Senja di Braga Trio',
    'Band',
    array['Akustik', 'Indie', 'Pop'],
    1800000,
    4.9,
    42,
    'https://www.youtube.com/embed/jfKfPfyJRdk',
    '[{"name":"Akustik Kafe 2 Jam (2x45 menit)","price":1800000,"duration":"2 Jam","includes":["Vokal + Gitar Akustik + Cajon","Sound check 45 menit sebelum acara","Request hingga 5 lagu"]},{"name":"Intimate Garden Acoustic (3 Jam)","price":3200000,"duration":"3 Jam","includes":["Formasi Kuartet + Bass/Sax","Mini PA System opsional","List lagu custom pengantin/brand"]}]'::jsonb,
    'Trio akustik asal Jalan Braga yang rutin mengisi coffee shop heritage, intimate wedding Lembang, dan peluncuran brand lokal Bandung.',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '22222222-2222-4222-8222-000000000002',
    '11111111-1111-4111-8111-000000000012',
    'Nadia Larasati',
    'Penyanyi',
    array['Jazz', 'Pop', 'Akustik'],
    1500000,
    5.0,
    31,
    'https://www.youtube.com/embed/Dx5qFachd3A',
    '[{"name":"Soloist Lounge & Dinner (2 Jam)","price":1500000,"duration":"2 Jam","includes":["Solo vocal + backing track profesional","2 sesi x 45 menit"]},{"name":"Nadia + Grand Piano / Guitarist","price":2900000,"duration":"3 Jam","includes":["Duo vokal & pianis jazz Bandung","Cocok untuk resepsi hotel Dago & gala dinner"]}]'::jsonb,
    'Vokalis jazz & pop berkarakter hangat dari kawasan Dago Atas. Berpengalaman tampil di hotel bintang 5, rooftop lounge, dan akad nikah.',
    'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '22222222-2222-4222-8222-000000000003',
    '11111111-1111-4111-8111-000000000013',
    'Raka Pratama MC',
    'MC',
    array['Pop', 'Top 40'],
    2200000,
    4.9,
    64,
    'https://www.youtube.com/embed/5qap5aO4i9A',
    '[{"name":"MC Corporate Gathering & Seminar","price":2200000,"duration":"Half Day (4 Jam)","includes":["Bilingual Indonesia - English","Technical meeting & susunan rundown"]},{"name":"MC Wedding Akad + Resepsi","price":3800000,"duration":"Full Day (6 Jam)","includes":["Pendampingan gladi resik","Koordinasi langsung dengan WO & band"]}]'::jsonb,
    'Master of Ceremony bilingual (ID/EN) spesialis outdoor wedding Lembang, gathering BUMN, dan konferensi startup Bandung.',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '22222222-2222-4222-8222-000000000004',
    '11111111-1111-4111-8111-000000000014',
    'DJ Keiko Vance',
    'DJ',
    array['Top 40', 'Pop', 'Indie'],
    2750000,
    4.8,
    27,
    'https://www.youtube.com/embed/4xDzrJKXOOY',
    '[{"name":"Sunset Rooftop & Cafe Set (2 Jam)","price":2750000,"duration":"2 Jam","includes":["Nu-disco, City Pop, & Indie House","Controller Pioneer DDJ-FLX10 pribadi"]},{"name":"Wedding After-Party & Club Night","price":4500000,"duration":"3 Jam","includes":["Open format Top 40 & R&B Mashup","Termasuk koordinasi lighting cue"]}]'::jsonb,
    'DJ open-format dan nu-disco berbasis di Ciumbuleuit. Sering mengisi after-party wedding, pop-up market, dan rooftop cafe Bandung Utara.',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '22222222-2222-4222-8222-000000000005',
    '11111111-1111-4111-8111-000000000015',
    'Parahyangan Symphony Band',
    'Band',
    array['Top 40', 'Jazz', 'Pop'],
    4800000,
    5.0,
    53,
    'https://www.youtube.com/embed/jfKfPfyJRdk',
    '[{"name":"Full Band Wedding 6 Personel","price":4800000,"duration":"3 Jam","includes":["2 Vokalis (Male & Female), Keyboard, Gitar, Bass, Drum","Saxophone opsional","Wardrobe serasi tema acara"]},{"name":"Corporate Gala & Awarding Night","price":6500000,"duration":"4 Jam","includes":["Full band 7 personel + Saxophone","Sound engineer pendamping"]}]'::jsonb,
    'Band wedding & gala premium dari Buahbatu dengan aransemen bersih dan repertoar 300+ lagu mulai dari jazz klasik hingga Top 40.',
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '22222222-2222-4222-8222-000000000006',
    '11111111-1111-4111-8111-000000000016',
    'Antapani Koplo Collective',
    'Band',
    array['Dangdut', 'Pop', 'Top 40'],
    3500000,
    4.9,
    38,
    'https://www.youtube.com/embed/5qap5aO4i9A',
    '[{"name":"Koplo Ambyar Festival Set (90 Menit)","price":3500000,"duration":"90 Menit","includes":["Full percussion kendang + 5 personel","Interaksi penonton & sing-along"]},{"name":"Pesta Rakyat & Family Gathering","price":5200000,"duration":"3 Jam","includes":["Pop Sunda, Dangdut Modern, & Koplo","MC interaktif pendamping"]}]'::jsonb,
    'Kolektif musik panggung energik asal Antapani yang meramu pop Indonesia, Sunda modern, dan dangdut koplo elegan untuk gathering & pensi.',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=80'
  )
on conflict (id) do nothing;

-- 4 EO & WO LOKAL BANDUNG
insert into public.eo_profiles (id, profile_id, company_name, specialties, min_budget, portfolio_summary, completed_events, rating, cover_image)
values
  (
    '33333333-3333-4333-8333-000000000001',
    '11111111-1111-4111-8111-000000000021',
    'Kirana Pine Wedding & Event',
    array['Wedding', 'Intimate Outdoor'],
    35000000,
    'Spesialis hutan pinus Lembang, Cikole, dan vila Setiabudi. Menangani 120+ pernikahan outdoor & indoor dengan kru lapangan berseragam.',
    124,
    5.0,
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '33333333-3333-4333-8333-000000000002',
    '11111111-1111-4111-8111-000000000022',
    'Braga Kreasi Live',
    array['Live Music Kafe', 'Festival', 'Brand Activation'],
    12000000,
    'Kurator panggung musik mingguan kafe Bandung Pusat, pop-up festival kreatif, dan peluncuran produk F&B di koridor Braga–Naripan.',
    89,
    4.9,
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '33333333-3333-4333-8333-000000000003',
    '11111111-1111-4111-8111-000000000023',
    'Dago Summit Corporate EO',
    array['Corporate Gathering', 'Conference', 'Awarding'],
    25000000,
    'Mitra tepercaya perusahaan teknologi & perbankan untuk townhall, gala dinner hotel Dago, dan outing outbound Ciwidey–Lembang.',
    96,
    4.9,
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '33333333-3333-4333-8333-000000000004',
    '11111111-1111-4111-8111-000000000024',
    'Cimahi Stage Production',
    array['Festival', 'Corporate Gathering', 'Live Music Kafe'],
    15000000,
    'Produksi panggung lengkap (rigging, FOH sound, lighting, LED videotron) untuk pensi kampus, festival komunitas Cimahi & Bandung Barat.',
    72,
    4.8,
    'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=80'
  )
on conflict (id) do nothing;

-- 4 ACARA PUBLIK + 4 OPEN GIG DI BANDUNG RAYA
insert into public.events (id, creator_id, title, type, area, venue, event_date, event_time, budget, description, needed_category, status, cover_image)
values
  -- 4 ACARA PUBLIK
  (
    '44444444-4444-4444-8444-000000000001',
    '11111111-1111-4111-8111-000000000022',
    'Braga Friday Vinyl & Acoustic Night',
    'public_event',
    'Bandung Pusat & Braga',
    'Kopi Braga Heritage Courtyard',
    '2027-01-08',
    '19:30 WIB',
    0,
    'Sesi musik akustik & pemutaran piringan hitam indie Bandung setiap Jumat malam. Gratis masuk dengan pembelian minuman.',
    null,
    'open',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '44444444-4444-4444-8444-000000000002',
    '11111111-1111-4111-8111-000000000021',
    'Lembang Pine Forest Jazz Picnic',
    'public_event',
    'Setiabudi & Lembang',
    'Orchid & Pine Deck Cikole',
    '2027-01-16',
    '16:00 WIB',
    125000,
    'Piknik sore ditemani kuartet jazz lokal, tenant kopi artisan Lembang, dan instalasi cahaya senja di tengah hutan pinus.',
    null,
    'open',
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '44444444-4444-4444-8444-000000000003',
    '11111111-1111-4111-8111-000000000023',
    'Dago Pakar Sunset Rooftop Session',
    'public_event',
    'Dago & Ciumbuleuit',
    'Awan Langit Rooftop Bar, Dago Pakar',
    '2027-01-17',
    '17:30 WIB',
    75000,
    'City-pop & nu-disco DJ set sambil menikmati pemandangan city light Bandung dari teras Dago Pakar.',
    null,
    'open',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80'
  ),
  (
    '44444444-4444-4444-8444-000000000004',
    '11111111-1111-4111-8111-000000000024',
    'Cimahi Creative Sound & Food Fest',
    'public_event',
    'Cimahi',
    'Technopark Amphitheatre Cimahi',
    '2027-01-24',
    '15:00 WIB',
    35000,
    'Festival akhir pekan menampilkan 8 band indie Cimahi-Bandung, 40 booth kuliner lokal, dan panggung komunitas kreatif.',
    null,
    'open',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=80'
  ),
  -- 4 OPEN GIGS
  (
    '44444444-4444-4444-8444-000000000005',
    '11111111-1111-4111-8111-000000000022',
    'Dicari: Duo/Trio Akustik Reguler Sabtu Malam',
    'open_gig',
    'Bandung Pusat & Braga',
    'Kedai Rupa & Roastery, Jl. Braga',
    '2027-01-09',
    '20:00 WIB',
    1750000,
    'Mencari duo atau trio akustik bergenre Pop/Indie/Folk untuk mengisi slot 2x45 menit setiap Sabtu malam. Sound system kafe sudah tersedia.',
    'Band',
    'open',
    null
  ),
  (
    '44444444-4444-4444-8444-000000000006',
    '11111111-1111-4111-8111-000000000021',
    'Open Call: MC Bilingual Intimate Wedding Lembang',
    'open_gig',
    'Setiabudi & Lembang',
    'Villa Kayu Pinus, Lembang',
    '2027-01-23',
    '15:00 WIB',
    3000000,
    'Dibutuhkan MC berpengalaman bilingual (ID/EN) untuk 120 tamu intimate wedding bernuansa hangat & tidak terlalu formal.',
    'MC',
    'open',
    null
  ),
  (
    '44444444-4444-4444-8444-000000000007',
    '11111111-1111-4111-8111-000000000023',
    'Dicari: Penyanyi Jazz / Band Ringan Gala Dinner',
    'open_gig',
    'Buahbatu & Bandung Selatan',
    'Trans Convention Hall Wing, Buahbatu',
    '2027-01-29',
    '19:00 WIB',
    4200000,
    'Klien korporat membutuhkan band jazz ringan atau penyanyi + pianis untuk acara makan malam apresiasi mitra (200 pax).',
    'Penyanyi',
    'open',
    null
  ),
  (
    '44444444-4444-4444-8444-000000000008',
    '11111111-1111-4111-8111-000000000024',
    'Open Gig: DJ / Band Penutup Grand Opening Cafe',
    'open_gig',
    'Antapani & Bandung Timur',
    'Halaman Timur Coffee Space, Antapani',
    '2027-02-06',
    '19:30 WIB',
    2500000,
    'Grand opening coffee space berkapasitas 300 orang di Antapani. Mencari DJ Nu-Disco/Top 40 atau band upbeat untuk sesi 2 jam.',
    'DJ',
    'open',
    null
  )
on conflict (id) do nothing;
