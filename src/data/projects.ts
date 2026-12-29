export type Locale = "en" | "id";

export type Discipline = "uiux" | "logo" | "poster" | "motion";
export type Aspect = "16:10" | "1:1" | "4:5" | "16:9" | "9:16";

export type Project = {
  slug: string;
  name: string;
  discipline: Discipline;
  tagline: { en: string; id: string };
  description: { en: string; id: string };
  category: string;
  year: string;
  role: { en: string; id: string };
  stack: string[];
  tools: string[];
  scope: { en: string; id: string };
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
  aspect: Aspect;
  previewLabel: { en: string; id: string };
  image?: string;
  video?: string;
  /* UI/UX case study */
  problem?: { en: string; id: string };
  decisions?: { en: string[]; id: string[] };
  flow?: { en: string[]; id: string[] };
  outcomes?: { en: string[]; id: string[] };
  tokens?: { name: string; hex: string; role: { en: string; id: string } }[];
  typeScale?: { label: string; sample: string; size: string; weight: number }[];
  /* Graphic case study */
  brief?: { en: string; id: string };
  format?: { en: string; id: string };
  slides?: { label: string; note: { en: string; id: string }; tone: string }[];
};

export const projects: Project[] = [
  {
    slug: "sakunode",
    name: "Sakunode",
    discipline: "uiux",
    tagline: { en: "Personal finance, made conversational.", id: "Keuangan pribadi, jadi lebih natural." },
    description: {
      en: "A personal finance tracker that connects WhatsApp Cloud API, Supabase, and Google OAuth to turn everyday messages into clear cash-flow records.",
      id: "Pelacak keuangan pribadi yang menghubungkan WhatsApp Cloud API, Supabase, dan Google OAuth untuk mengubah pesan harian menjadi catatan arus kas yang jelas.",
    },
    category: "SaaS / Fintech",
    year: "2025",
    role: { en: "UI/UX & Full-stack", id: "UI/UX & Full-stack" },
    stack: ["Next.js", "Supabase", "WhatsApp Cloud API", "Google OAuth"],
    tools: ["Next.js", "Supabase", "Figma"],
    scope: { en: "Product UI, web app", id: "UI produk, web app" },
    liveUrl: "https://sakunode.web.id",
    accent: "#1F6A5A",
    aspect: "16:10",
    previewLabel: { en: "Interactive preview", id: "Pratinjau interaktif" },
    problem: { en: "Tracking daily expenses often feels like admin work. Spreadsheets are slow and disconnected from how people actually communicate.", id: "Mencatat pengeluaran harian sering terasa seperti pekerjaan admin. Spreadsheet lambat dan jauh dari cara orang berkomunikasi." },
    decisions: {
      en: ["Used WhatsApp as the capture channel to reduce friction at the moment of spending.", "Designed a calm dashboard hierarchy: balance context first, transaction detail second.", "Kept charts minimal and readable, favoring quick scanning over decorative visuals."],
      id: ["Menggunakan WhatsApp sebagai kanal input untuk mengurangi friksi saat mencatat.", "Merancang hierarki dashboard yang tenang: konteks saldo dulu, detail transaksi kemudian.", "Menjaga visualisasi tetap minimal dan mudah dibaca, fokus pada pemindaian cepat."],
    },
    flow: { en: ["Sign in with Google", "Log expense via WhatsApp", "Review cash-flow dashboard", "Filter and reflect"], id: ["Masuk dengan Google", "Catat pengeluaran via WhatsApp", "Tinjau dashboard arus kas", "Filter dan evaluasi"] },
    outcomes: { en: ["A single flow from chat-based input to a structured financial overview.", "A low-noise interface for daily money awareness."], id: ["Satu alur dari input berbasis chat ke ringkasan keuangan terstruktur.", "Antarmuka minim distraksi untuk kesadaran finansial harian."] },
    tokens: [
      { name: "Primary", hex: "#1F6A5A", role: { en: "Actions & status", id: "Aksi & status" } },
      { name: "Canvas", hex: "#F6F5F0", role: { en: "Background", id: "Latar" } },
      { name: "Surface", hex: "#FCFBF8", role: { en: "Cards", id: "Kartu" } },
      { name: "Ink", hex: "#171614", role: { en: "Primary text", id: "Teks utama" } },
    ],
    typeScale: [
      { label: "Display", sample: "Cash flow, clear.", size: "32px", weight: 700 },
      { label: "Body", sample: "Track spending without spreadsheet fatigue.", size: "15px", weight: 400 },
      { label: "Label", sample: "INCOME / EXPENSE", size: "11px", weight: 500 },
    ],
  },
  {
    slug: "campus-lost-found",
    name: "Campus Lost & Found",
    discipline: "uiux",
    tagline: { en: "A calmer way to reunite people with their things.", id: "Cara yang lebih tenang untuk mempertemukan orang dengan barangnya." },
    description: { en: "A multi-campus lost & found portal with a green/blue/white visual system, built to make reporting and browsing lost items feel trustworthy and fast.", id: "Portal lost & found multi-kampus dengan sistem visual hijau/biru/putih, dirancang agar pelaporan dan pencarian barang terasa terpercaya dan cepat." },
    category: "Web Platform",
    year: "2025",
    role: { en: "UI/UX & Front-end", id: "UI/UX & Front-end" },
    stack: ["Laravel", "Supabase", "Tailwind CSS", "PHP"],
    tools: ["Laravel", "Supabase", "Figma"],
    scope: { en: "Platform UI, front-end", id: "UI platform, front-end" },
    liveUrl: "https://campuslostandfound.web.id",
    repoUrl: "https://github.com/AlhadiAzumi/Lost-Found",
    accent: "#2F6FB0",
    aspect: "16:10",
    previewLabel: { en: "Interactive preview", id: "Pratinjau interaktif" },
    problem: { en: "Lost-and-found info on campus is scattered across chats and boards, making it hard to verify, search, and act quickly.", id: "Info barang hilang di kampus tersebar di chat dan papan pengumuman, sehingga sulit diverifikasi, dicari, dan ditindak cepat." },
    decisions: {
      en: ["Used a green/blue/white palette to balance trust (blue) with recovery (green).", "Designed status-first cards so users can scan Lost vs Found instantly.", "Structured the flow around quick reporting and fast filtering by status."],
      id: ["Menggunakan palet hijau/biru/putih untuk menyeimbangkan kepercayaan (biru) dan pemulihan (hijau).", "Merancang kartu berbasis status agar pengguna bisa memindai Hilang vs Ditemukan secara instan.", "Menyusun alur sekitar pelaporan cepat dan filter status yang ringan."],
    },
    flow: { en: ["Browse items", "Filter by status", "View detail", "Report or claim"], id: ["Jelajahi barang", "Filter status", "Lihat detail", "Lapor atau klaim"] },
    outcomes: { en: ["A single, searchable place for campus lost-and-found information.", "A visual language that feels official without being heavy."], id: ["Satu tempat terpusat dan mudah dicari untuk info barang hilang kampus.", "Bahasa visual yang terasa resmi tanpa terasa berat."] },
    tokens: [
      { name: "Trust Blue", hex: "#2F6FB0", role: { en: "Primary actions", id: "Aksi utama" } },
      { name: "Recovery", hex: "#2E7D5B", role: { en: "Found/success", id: "Ditemukan/sukses" } },
      { name: "Canvas", hex: "#F8FAFC", role: { en: "Background", id: "Latar" } },
      { name: "Ink", hex: "#17212B", role: { en: "Headings", id: "Judul" } },
    ],
    typeScale: [
      { label: "Display", sample: "Find what's missing.", size: "32px", weight: 700 },
      { label: "Body", sample: "Report a lost item in under a minute.", size: "15px", weight: 400 },
      { label: "Badge", sample: "FOUND", size: "11px", weight: 600 },
    ],
  },
  {
    slug: "pseudonym",
    name: "Pseudonym",
    discipline: "uiux",
    tagline: { en: "Honest messages, thoughtfully anonymous.", id: "Pesan jujur, anonim dengan bijak." },
    description: { en: "A full-stack anonymous messaging web app with a card-based identity, built with PHP, Supabase, Google OAuth, and Tailwind CSS.", id: "Aplikasi web pesan anonim full-stack dengan identitas berbasis kartu, dibangun dengan PHP, Supabase, Google OAuth, dan Tailwind CSS." },
    category: "Social Web App",
    year: "2025",
    role: { en: "UI/UX & Full-stack", id: "UI/UX & Full-stack" },
    stack: ["PHP", "Supabase", "Google OAuth", "Tailwind CSS"],
    tools: ["PHP", "Supabase", "Figma"],
    scope: { en: "Web app, product UI", id: "Web app, UI produk" },
    liveUrl: "https://pseudonym.site",
    repoUrl: "https://github.com/AlhadiAzumi/pseudonym",
    accent: "#7A63B8",
    aspect: "16:10",
    previewLabel: { en: "Interactive preview", id: "Pratinjau interaktif" },
    problem: { en: "Anonymous message tools often feel either unsafe or impersonal. The challenge was to make anonymity feel friendly, expressive, and safe to use.", id: "Tools pesan anonim sering terasa tidak aman atau impersonal. Tantangannya adalah membuat anonimitas terasa ramah, ekspresif, dan aman digunakan." },
    decisions: {
      en: ["Used a card metaphor to give each message a tangible, personal feel.", "Provided theme variations so users can express tone without revealing identity.", "Kept the send flow short and reassuring to encourage honest sharing."],
      id: ["Menggunakan metafora kartu agar tiap pesan terasa nyata dan personal.", "Menyediakan variasi tema agar pengguna bisa mengekspresikan nada tanpa membuka identitas.", "Menjaga alur kirim tetap singkat dan menenangkan untuk mendorong kejujuran."],
    },
    flow: { en: ["Open profile link", "Write a message", "Pick a card style", "Send anonymously"], id: ["Buka link profil", "Tulis pesan", "Pilih gaya kartu", "Kirim secara anonim"] },
    outcomes: { en: ["A distinct identity for an anonymous messaging product.", "A simple flow that balances expression with privacy."], id: ["Identitas yang khas untuk produk pesan anonim.", "Alur sederhana yang menyeimbangkan ekspresi dan privasi."] },
    tokens: [
      { name: "Lavender", hex: "#7A63B8", role: { en: "Brand accent", id: "Aksen brand" } },
      { name: "Ink", hex: "#2A2438", role: { en: "Card text", id: "Teks kartu" } },
      { name: "Paper", hex: "#FBF7F1", role: { en: "Card surface", id: "Permukaan kartu" } },
      { name: "Blush", hex: "#D97A9A", role: { en: "Highlight", id: "Sorotan" } },
    ],
    typeScale: [
      { label: "Display", sample: "say it softly.", size: "32px", weight: 700 },
      { label: "Body", sample: "A small note, sent with care.", size: "15px", weight: 400 },
      { label: "Label", sample: "ANONYMOUS", size: "11px", weight: 500 },
    ],
  },
  {
    slug: "datalearners",
    name: "datalearners.xxv",
    discipline: "uiux",
    tagline: { en: "A class portal that actually feels alive.", id: "Portal kelas yang benar-benar terasa hidup." },
    description: { en: "An interactive class portal for TI-2B PNL, designed in Figma and built with React.js to centralize modules, schedules, and class highlights.", id: "Portal kelas interaktif untuk TI-2B PNL, dirancang di Figma dan dibangun dengan React.js untuk memusatkan modul, jadwal, dan sorotan kelas." },
    category: "Class Portal",
    year: "2024",
    role: { en: "UI/UX Designer & Front-end", id: "Desainer UI/UX & Front-end" },
    stack: ["React.js", "Figma", "Tailwind CSS"],
    tools: ["Figma", "React.js", "Tailwind"],
    scope: { en: "Portal UI, front-end", id: "UI portal, front-end" },
    liveUrl: "https://datalearnersxxv.my.id",
    accent: "#2E7DA6",
    aspect: "16:10",
    previewLabel: { en: "Interactive preview", id: "Pratinjau interaktif" },
    problem: { en: "Class information lived in scattered messages and files. Students needed one friendly place to find what matters for the week.", id: "Informasi kelas tersebar di pesan dan file. Mahasiswa butuh satu tempat yang ramah untuk menemukan hal penting setiap minggu." },
    decisions: {
      en: ["Designed in Figma first to align layout, tone, and content hierarchy with classmates.", "Used modular cards so schedules, modules, and highlights are easy to scan.", "Added layout density options to fit different browsing preferences."],
      id: ["Mendesain di Figma terlebih dahulu untuk menyamakan layout, tone, dan hierarki konten.", "Menggunakan kartu modular agar jadwal, modul, dan sorotan mudah dipindai.", "Menambahkan opsi kepadatan layout agar sesuai preferensi browsing yang berbeda."],
    },
    flow: { en: ["Land on portal", "Scan weekly highlights", "Open module", "Switch view mode"], id: ["Masuk portal", "Lihat sorotan mingguan", "Buka modul", "Ganti mode tampilan"] },
    outcomes: { en: ["A centralized, easy-to-scan hub for class information.", "A structured interface that made class resources easier to find."], id: ["Hub terpusat yang mudah dipindai untuk informasi kelas.", "Antarmuka terstruktur yang membuat sumber belajar lebih mudah ditemukan."] },
    tokens: [
      { name: "Sky", hex: "#2E7DA6", role: { en: "Accent & links", id: "Aksen & tautan" } },
      { name: "Ink", hex: "#1A2330", role: { en: "Text", id: "Teks" } },
      { name: "Cloud", hex: "#F1F5F9", role: { en: "Background", id: "Latar" } },
      { name: "Lime", hex: "#8FB339", role: { en: "Highlight", id: "Sorotan" } },
    ],
    typeScale: [
      { label: "Display", sample: "TI-2B, organized.", size: "32px", weight: 700 },
      { label: "Body", sample: "Everything your class needs, in one place.", size: "15px", weight: 400 },
      { label: "Label", sample: "MODULE", size: "11px", weight: 500 },
    ],
  },
  {
    slug: "scan-pilgan",
    name: "Scan Pilgan",
    discipline: "logo",
    tagline: { en: "A scan mark for an answer-sheet checker.", id: "Mark scan untuk pemeriksa lembar jawaban." },
    description: { en: "A solid rounded-square logo mark for the OpenCV answer-sheet grading project. The mark combines a scan frame and check motif for clear use in app UI and small sizes.", id: "Logo mark rounded-square solid untuk proyek penilaian lembar jawaban berbasis OpenCV. Mark menggabungkan bingkai scan dan motif centang agar jelas dipakai di UI aplikasi dan ukuran kecil." },
    category: "Brand Mark / App UI",
    year: "2025",
    role: { en: "Logo & UI Designer", id: "Desainer Logo & UI" },
    stack: ["Figma", "OpenCV", "Web"],
    tools: ["Figma", "Illustrator-ready vector"],
    scope: { en: "Logo mark, app identity", id: "Logo mark, identitas aplikasi" },
    repoUrl: "https://github.com/AlhadiAzumi/Website-Pengecekan-Jawaban-Pilgan",
    accent: "#C8431D",
    aspect: "1:1",
    previewLabel: { en: "Mark preview", id: "Pratinjau mark" },
    brief: { en: "Create a simple, solid logo for a web tool that checks multiple-choice answer sheets using OpenCV.", id: "Membuat logo sederhana dan solid untuk alat web pemeriksa lembar jawaban pilihan ganda berbasis OpenCV." },
    format: { en: "Logo mark (SVG/PNG), app icon, UI usage", id: "Logo mark (SVG/PNG), ikon aplikasi, penggunaan UI" },
  },
  {
    slug: "komit-pnl",
    name: "KOMIT PNL",
    discipline: "poster",
    tagline: { en: "Visual identity and feed system for a campus community.", id: "Identitas visual dan sistem feed untuk komunitas kampus." },
    description: { en: "Organizational branding, feed layouts, and event collateral for KOMIT PNL. Built as editable plates for consistent publication.", id: "Branding organisasi, layout feed, dan materi event untuk KOMIT PNL. Disusun sebagai plate yang bisa diedit untuk publikasi yang konsisten." },
    category: "Visual Identity / Feeds",
    year: "2025",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    stack: ["Figma", "Canva"],
    tools: ["Figma", "Canva"],
    scope: { en: "Identity, social feeds, event collateral", id: "Identitas, feed sosial, materi event" },
    accent: "#3A6B57",
    aspect: "4:5",
    previewLabel: { en: "Feed preview", id: "Pratinjau feed" },
    brief: { en: "Build a consistent visual direction for KOMIT PNL publications across feeds and event materials.", id: "Membangun arah visual yang konsisten untuk publikasi KOMIT PNL di feed dan materi event." },
    format: { en: "Instagram feed (4:5), event collateral, editable templates", id: "Feed Instagram (4:5), materi event, template yang bisa diedit" },
    slides: [
      { label: "Feed cover", note: { en: "Main identity plate", id: "Plate identitas utama" }, tone: "#3A6B57" },
      { label: "Event post", note: { en: "Announcement layout", id: "Layout pengumuman" }, tone: "#D7C9A8" },
      { label: "Info slide", note: { en: "Detail/content slide", id: "Slide detail/konten" }, tone: "#1F2A24" },
    ],
  },
  {
    slug: "cyber-day-2026",
    name: "Cyber Day 2026",
    discipline: "poster",
    tagline: { en: "Event visuals for a campus tech program.", id: "Visual event untuk program teknologi kampus." },
    description: { en: "Poster, feed, and banner slots for Cyber Day 2026. Designed for clear event information and a strong visual presence.", id: "Slot poster, feed, dan banner untuk Cyber Day 2026. Dirancang agar informasi event jelas dan tampilannya kuat." },
    category: "Event Publication",
    year: "2026",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    stack: ["Figma", "Canva"],
    tools: ["Figma", "Canva"],
    scope: { en: "Poster, feed, banner", id: "Poster, feed, banner" },
    accent: "#3E5C8A",
    aspect: "4:5",
    previewLabel: { en: "Poster preview", id: "Pratinjau poster" },
    brief: { en: "Prepare publication assets for Cyber Day 2026, covering event posters, feeds, and banners.", id: "Menyiapkan aset publikasi Cyber Day 2026, mencakup poster event, feed, dan banner." },
    format: { en: "Poster (4:5), feed carousel, banner", id: "Poster (4:5), carousel feed, banner" },
    slides: [
      { label: "Main poster", note: { en: "Primary event poster", id: "Poster event utama" }, tone: "#3E5C8A" },
      { label: "Feed slide", note: { en: "Supporting information", id: "Informasi pendukung" }, tone: "#DCE5F2" },
      { label: "Banner", note: { en: "Wide format adaptation", id: "Adaptasi format lebar" }, tone: "#1B2433" },
    ],
  },
  {
    slug: "pom-pnl-2026",
    name: "POM PNL 2026",
    discipline: "poster",
    tagline: { en: "Publication and documentation for campus sports week.", id: "Publikasi dan dokumentasi pekan olahraga kampus." },
    description: { en: "A pubdok archive for POM PNL 2026: vertical posters, carousel slides, and documentation photo slots.", id: "Arsip pubdok POM PNL 2026: poster vertikal, slide carousel, dan slot foto dokumentasi." },
    category: "Pubdok Archive",
    year: "2026",
    role: { en: "Publication & Documentation", id: "Publikasi & Dokumentasi" },
    stack: ["Figma", "Canva", "Photography"],
    tools: ["Figma", "Canva", "Camera"],
    scope: { en: "Posters, carousel, documentation", id: "Poster, carousel, dokumentasi" },
    accent: "#B85C2C",
    aspect: "4:5",
    previewLabel: { en: "Archive preview", id: "Pratinjau arsip" },
    brief: { en: "Support POM PNL 2026 with publication materials and documentation assets.", id: "Mendukung POM PNL 2026 dengan materi publikasi dan aset dokumentasi." },
    format: { en: "Poster (4:5), carousel, photo documentation", id: "Poster (4:5), carousel, foto dokumentasi" },
    slides: [
      { label: "Poster", note: { en: "Event poster", id: "Poster event" }, tone: "#B85C2C" },
      { label: "Carousel", note: { en: "Match/info slides", id: "Slide pertandingan/info" }, tone: "#F0E6D8" },
      { label: "Photo", note: { en: "Documentation slot", id: "Slot dokumentasi" }, tone: "#2D2A26" },
    ],
  },
  {
    slug: "mubes-policy-xiv",
    name: "Mubes XIV UKM POLICY PNL",
    discipline: "poster",
    tagline: { en: "Event collateral for an organizational assembly.", id: "Materi visual untuk musyawarah besar organisasi." },
    description: { en: "Visual collateral for Mubes XIV UKM POLICY PNL, prepared as editable publication slots.", id: "Materi visual untuk Mubes XIV UKM POLICY PNL, disiapkan sebagai slot publikasi yang bisa diedit." },
    category: "Event Collateral",
    year: "2025",
    role: { en: "Graphic Designer", id: "Desainer Grafis" },
    stack: ["Figma", "Canva"],
    tools: ["Figma", "Canva"],
    scope: { en: "Event poster & collateral", id: "Poster & materi event" },
    accent: "#7A4A2E",
    aspect: "4:5",
    previewLabel: { en: "Collateral preview", id: "Pratinjau materi" },
    brief: { en: "Create clear event collateral for Mubes XIV UKM POLICY PNL.", id: "Membuat materi visual event yang jelas untuk Mubes XIV UKM POLICY PNL." },
    format: { en: "Poster (4:5), feed slides", id: "Poster (4:5), slide feed" },
    slides: [
      { label: "Main poster", note: { en: "Event announcement", id: "Pengumuman event" }, tone: "#7A4A2E" },
      { label: "Detail slide", note: { en: "Schedule/details", id: "Jadwal/detail" }, tone: "#EFE7DC" },
    ],
  },
  {
    slug: "sakunode-motion",
    name: "Sakunode Promo Motion",
    discipline: "motion",
    tagline: { en: "A short motion piece for a finance product.", id: "Motion singkat untuk produk keuangan." },
    description: { en: "A promo motion graphic for Sakunode, prepared as a loop-ready video slot with product context.", id: "Motion graphic promosi untuk Sakunode, disiapkan sebagai slot video loop-ready dengan konteks produk." },
    category: "Motion Graphic",
    year: "2025",
    role: { en: "Motion Designer", id: "Desainer Motion" },
    stack: ["After Effects", "Figma"],
    tools: ["After Effects", "Figma"],
    scope: { en: "Promo motion, product teaser", id: "Motion promosi, teaser produk" },
    liveUrl: "https://sakunode.web.id",
    accent: "#1F6A5A",
    aspect: "16:9",
    previewLabel: { en: "Motion preview", id: "Pratinjau motion" },
    brief: { en: "Introduce Sakunode in a short, clear promo motion.", id: "Memperkenalkan Sakunode lewat motion promosi yang singkat dan jelas." },
    format: { en: "MP4 loop, 16:9 (landscape) / 9:16 (story-ready)", id: "MP4 loop, 16:9 (landscape) / 9:16 (story-ready)" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
