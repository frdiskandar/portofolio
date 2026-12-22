export const myProjects = [
  {
    id: 11,
    title: {
      id: "SHUJU: Fajar Hanakage — Game Samurai ASCII Pixel Art",
      en: "SHUJU: Fajar Hanakage — ASCII Pixel-Art Samurai Game",
    },
    description: {
      id: "Game aksi samurai ASCII pixel art di browser dengan Canvas 2D dan TypeScript. Bertahan melewati empat gelombang Klan Arashigawa hingga mengalahkan Kapten Arashigawa.",
      en: "Browser-based ASCII pixel-art samurai action game built with Canvas 2D and TypeScript. Survive four waves of the Arashigawa Clan and defeat Captain Arashigawa.",
    },
    subDescription: {
      id: [
        "Membangun game aksi proyeksi 3/4 oblique sepenuhnya di browser memakai TypeScript, Vite, dan HTML5 Canvas 2D tanpa library runtime atau aset eksternal.",
        "Merancang sistem tempur dengan kombo 3 tebasan + input buffer, dash 2 charge dengan Perfect Dodge (slow-motion dan tebasan kritis), parry berjendela 0,18 detik yang memantulkan panah, serta serangan merah yang harus dihindari.",
        "Menambahkan tiga jurus Resolve (Tebasan Bulan, Topan Bambu, Fajar Terakhir) dan lima tipe musuh termasuk bos Kapten Arashigawa di gelombang keempat.",
        "Menjaga framerate tetap stabil di fixed-timestep 60 Hz lewat framebuffer virtual 640×360 (nearest-neighbour), atlas font bitmap 5×7 berwarna, layer peta desa statis offscreen, dan object pooling untuk partikel maupun proyektil.",
        "Mengimplementasikan AI musuh dengan flow field BFS 8-arah dan line-of-sight DDA eksak pada peta 120×64 sel, lengkap dengan sintesis SFX WebAudio serta kontrol sentuh otomatis di layar mobile.",
        "Menyertakan 14 unit test Node untuk menguji font, sprite ASCII, geometri proyeksi, line-of-sight DDA, keterjangkauan flow field, dan state machine Shuju.",
      ],
      en: [
        "Built a 3/4 oblique top-down action game running natively in the browser with TypeScript, Vite, and HTML5 Canvas 2D—no runtime libraries or external art/audio assets.",
        "Implemented responsive combat: a 3-hit slash combo with input buffering, 2-charge dashes with Perfect Dodge (slow-motion and guaranteed crit), a 0.18s parry window that deflects arrows, and unblockable red attacks.",
        "Added three Resolve skills (Moon Slash, Bamboo Tempest, Final Dawn) and five enemy types culminating in Captain Arashigawa on wave four.",
        "Kept frame pacing steady at a 60 Hz fixed timestep using a 640×360 virtual framebuffer (nearest-neighbour scaling), a pre-rendered 5×7 colored bitmap font atlas, an offscreen static village layer, and fixed object pools for particles and projectiles.",
        "Built enemy navigation with an 8-way BFS flow field and exact DDA line-of-sight across a 120×64 grid, paired with WebAudio synthesized SFX and automatic touch controls on mobile screens.",
        "Included 14 Node unit tests covering bitmap font coverage, ASCII sprites, projection geometry, DDA line-of-sight, flow-field reachability, and the player state machine.",
      ],
    },
    href: "https://game-pixel-art.vercel.app/",
    repoUrl: "https://github.com/frdiskandar/shuju-fajar-hanakage",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/hanakage.avif",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 2, name: "Canvas 2D", path: "/assets/logos/html5.svg" },
      { id: 3, name: "Vite", path: "/assets/logos/vitejs.svg" },
    ],
  },
  {
    id: 10,
    title: {
      id: "nusa — Agentic AI Terminal Coding Agent",
      en: "nusa — Terminal Coding Agent",
    },
    description: {
      id: "Coding agent interaktif di terminal yang bisa membaca, menulis, dan menjalankan file, baik memakai endpoint model OpenAI-compatible sendiri maupun agent eksternal lewat Agent Client Protocol.",
      en: "Interactive terminal coding agent that reads, edits, and runs files using your own OpenAI-compatible endpoint or external agents over the Agent Client Protocol.",
    },
    subDescription: {
      id: [
        "Membangun antarmuka terminal dengan TypeScript dan Ink (React 19): jawaban streaming, kartu tool yang bisa dilipat, diff inline, daftar rencana, modal izin, tema, dan command palette.",
        "Menjalankan agent LangGraph sendiri ke endpoint OpenAI-compatible mana pun (cukup isi base URL dan nama model) tanpa daftar provider yang dikunci.",
        "Menyatukan backend lokal dan eksternal ke satu stream event yang seragam, sehingga ACP agent seperti Claude Code, Gemini CLI, Codex, OpenCode, Cursor, Copilot, dan goose tampil di UI yang sama.",
        "Menaruh setiap aksi yang mengubah file atau sistem di balik gerbang izin (ask, auto, atau deny), dengan auto-approve untuk tool baca-saja seperti read_file, list_dir, glob, dan grep.",
        "Memakai arsitektur hexagonal berlapis (domain, application, adapters, ui) yang dijaga dependency-cruiser agar hanya composition root yang mengimpor adapter.",
        "Mendukung konfigurasi berlapis (default, konfigurasi global, .nusa.json proyek, env, flag CLI) dengan validasi zod serta perintah `nusa config` untuk melacak sumber tiap nilai sambil menyamarkan secret.",
        "Menyediakan mode headless (`nusa run` / `-p`, output JSON) untuk CI, wizard setup clack, dan preset ACP custom berisi command, argumen, serta env.",
      ],
      en: [
        "Built a terminal UI with TypeScript and Ink (React 19) featuring streamed responses, collapsible tool cards, inline diffs, plans, permission prompts, themes, and a command palette.",
        "Connected a custom LangGraph agent loop to any OpenAI-compatible endpoint via base URL and model name, with no hardcoded provider list.",
        "Unified local and external backends behind one normalized event stream so ACP agents like Claude Code, Gemini CLI, Codex, OpenCode, Cursor, Copilot, and goose share the same interface.",
        "Guarded every state-changing action with ask/auto/deny permission modes while auto-approving read-only tools like read_file, list_dir, glob, and grep.",
        "Enforced a layered hexagonal architecture (domain, application, adapters, ui) checked by dependency-cruiser so only the composition root imports adapters.",
        "Added layered configuration (defaults, global config, project .nusa.json, env, CLI flags) validated with Zod, plus `nusa config` to trace where each setting comes from with masked secrets.",
        "Included headless CI mode (`nusa run` / `-p` with JSON output), a clack setup wizard, and custom ACP presets for command, args, and environment variables.",
      ],
    },
    href: "https://github.com/frdiskandar/Agentic-AI",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/aiagent.webm",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "Node.js", path: "/assets/logos/nodejs.svg" },
    ],
  },
  {
    id: 9,
    title: {
      id: "Pomodoro — Timer Fokus Pixel-Art",
      en: "Pomodoro — Pixel-Art Focus Timer",
    },
    description: {
      id: "Aplikasi pomodoro bergaya pixel-art untuk Android, iOS, dan web dengan timer 48 blok, siklus istirahat otomatis, todolist, dan statistik harian hingga bulanan.",
      en: "Pixel-art pomodoro app for Android, iOS, and web featuring a 48-block timer, automatic break cycles, a to-do list, and daily-to-monthly stats.",
    },
    subDescription: {
      id: [
        "Membangun aplikasi lintas platform untuk Android, iOS, dan web memakai Expo SDK 58, React Native, TypeScript, dan Expo Router.",
        "Merancang timer 48 blok untuk mode fokus, istirahat pendek, dan istirahat panjang, lengkap dengan siklus otomatis serta interval istirahat panjang yang bisa diatur.",
        "Menghitung sisa waktu dari timestamp absolut supaya sesi tetap berjalan akurat meski aplikasi ditutup.",
        "Membuat todolist (tambah, centang, hapus, pilih tugas aktif) yang terhubung ke hitungan pomodoro tiap tugas, ditambah statistik harian, mingguan, dan bulanan beserta grafik aktivitas.",
        "Memasang notifikasi lokal (expo-notifications) dan efek suara chiptune (expo-audio), dengan kanal Android hening saat aplikasi aktif agar suara tidak bertumpuk.",
        "Memisahkan state data dan state tick timer di reducer + context supaya UI tidak re-render setiap detik, dan menyimpan data lokal di AsyncStorage tanpa perlu login.",
        "Membuat seluruh aset ikon, splash screen, dan audio secara prosedural lewat script Python agar tetap tajam di grid pixel.",
      ],
      en: [
        "Built a cross-platform app for Android, iOS, and web using Expo SDK 58, React Native, TypeScript, and Expo Router.",
        "Designed a 48-block timer covering focus, short break, and long break modes with automatic cycle transitions and configurable long-break intervals.",
        "Tracked active timers via absolute timestamps so sessions stay accurate even when the app is closed.",
        "Added a task list (create, toggle, delete, set active) that logs pomodoros per task, alongside daily, weekly, and monthly activity charts.",
        "Integrated local notifications (expo-notifications) and chiptune cues (expo-audio), silencing the Android notification channel in the foreground to avoid double audio.",
        "Split persistent data from tick state across separate reducer/context providers to avoid full-UI re-renders every second, storing everything offline in AsyncStorage with no account required.",
        "Generated pixel-crisp icons, splash assets, and chiptune audio procedurally via Python scripts.",
      ],
    },
    href: "https://github.com/frdiskandar/pomodoro-app",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/pomoapp.webm",
    tags: [
      { id: 1, name: "React Native", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
    ],
  },
  {
    id: 3,
    title: {
      id: "IFLIX — Platform Streaming Watch-Together",
      en: "IFLIX — Watch-Together Streaming Platform",
    },
    description: {
      id: "Clone platform streaming ala Netflix dengan fitur watch-together: semua orang di satu room menonton video di detik yang sama secara real-time.",
      en: "Netflix-style streaming clone with watch-together rooms where everyone stays synced on the exact same playback timestamp in real time.",
    },
    subDescription: {
      id: [
        "Membangun platform watch-together dengan React 19, Vite, dan TypeScript di frontend serta Go (stdlib) di backend.",
        "Menjadikan backend sebagai sumber kebenaran tunggal untuk state room (videoId, positionMs, playing, version) dengan sinkronisasi WebSocket (Gorilla) ke tiap peserta.",
        "Menyebarkan kontrol play, pause, seek, dan ganti video secara real-time dengan resolusi konflik last-writer-wins berbasis version.",
        "Memproxy katalog film dan serial dari upstream API lewat backend Go dengan cache 1 jam (Redis jika tersedia, fallback in-memory) serta alur play-info → claim → redeem.",
        "Mendukung multi-replica memakai RabbitMQ, Docker Compose, dan Nginx dengan kontrak terpadu di proto (rooms.ws.json + homepage.openapi.json).",
      ],
      en: [
        "Built the watch-together platform with React 19, Vite, and TypeScript on the frontend and Go (stdlib) on the backend.",
        "Kept room state (videoId, positionMs, playing, version) authoritative on the server, broadcasting updates to all peers over Gorilla WebSockets.",
        "Synced play, pause, seek, and video-change events in real time using versioned last-writer-wins conflict resolution.",
        "Proxied movie and series feeds through the Go backend with a 1-hour cache (Redis with in-memory fallback) and a play-info → claim → redeem playback flow.",
        "Added multi-replica scaling via RabbitMQ, Docker Compose, and Nginx backed by shared specs in proto (rooms.ws.json and homepage.openapi.json).",
      ],
    },
    href: "https://iflix-lyart.vercel.app",
    repoUrl: "https://github.com/frdiskandar/iflix",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/iflix.webp",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Golang", path: "/assets/logos/golang.svg" },
      { id: 4, name: "Vite", path: "/assets/logos/vitejs.svg" },
      { id: 5, name: "Docker", path: "/assets/logos/docker.svg" },
    ],
  },
  {
    id: 8,
    title: {
      id: "Database Engine dari Nol (TypeScript)",
      en: "Database from Scratch (TypeScript)",
    },
    description: {
      id: "Proyek membuat database engine sendiri dari nol untuk mempelajari cara data ditulis, di-parse, dan disimpan ke memori maupun file biner.",
      en: "A miniature SQL database engine built from scratch in TypeScript to learn how rows are parsed, serialized, and persisted to disk.",
    },
    subDescription: {
      id: [
        "Membangun RDBMS mini ala SQLite dari nol menggunakan TypeScript tanpa library database eksternal.",
        "Merancang penyimpanan persisten berbasis page berukuran 4096 byte per page di dalam satu file biner (db.bin).",
        "Mengimplementasikan serialisasi record untuk tipe data INT, FLOAT, TEXT, dan BOOL.",
        "Membuat SQL lexer, parser, dan executor untuk perintah CREATE TABLE, INSERT, SELECT + WHERE, UPDATE, dan DELETE.",
        "Menerapkan flag soft delete serta operasi UPDATE melalui mekanisme DELETE lalu INSERT.",
      ],
      en: [
        "Built an SQLite-inspired mini RDBMS from scratch in TypeScript with zero external database libraries.",
        "Designed page-based persistent storage using 4096-byte pages inside a single binary file (db.bin).",
        "Implemented binary record serialization for INT, FLOAT, TEXT, and BOOL columns.",
        "Wrote a SQL lexer, parser, and query executor supporting CREATE TABLE, INSERT, SELECT + WHERE, UPDATE, and DELETE.",
        "Handled row deletion via soft-delete flags and implemented UPDATE as a DELETE followed by an INSERT.",
      ],
    },
    href: "https://github.com/frdiskandar/database-from-scratch-ts",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/database_fs.gif",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 2, name: "Node.js", path: "/assets/logos/nodejs.svg" },
    ],
  },
  {
    id: 6,
    title: {
      id: "Conferencing App (Zoom Clone)",
      en: "Conferencing App (Zoom Clone)",
    },
    description: {
      id: "Aplikasi video meeting real-time untuk membuat, menjadwalkan, dan bergabung ke rapat lewat tautan dengan autentikasi pengguna.",
      en: "Real-time video conferencing web app for starting instant meetings, scheduling calls, and joining personal rooms via link.",
    },
    subDescription: {
      id: [
        "Membangun aplikasi web video conferencing menggunakan Next.js 16 App Router dan TypeScript.",
        "Memasang autentikasi pengguna dan proteksi rute dengan Clerk.",
        "Mengintegrasikan Stream.io Video SDK untuk rapat instan, jadwal meeting, personal room, serta fitur gabung via tautan.",
        "Membuat token autentikasi Stream di sisi server menggunakan Next.js Server Actions.",
        "Menyusun antarmuka rapat yang responsif dengan Tailwind CSS, shadcn/ui, dan komponen video Stream.",
      ],
      en: [
        "Built a real-time video conferencing web app using Next.js 16 App Router and TypeScript.",
        "Added user authentication and protected routes with Clerk.",
        "Integrated Stream.io Video SDK for instant meetings, scheduled calls, personal rooms, and join-by-link flows.",
        "Generated Stream authentication tokens on the server via Next.js Server Actions.",
        "Styled the meeting interface with Tailwind CSS, shadcn/ui, and Stream video components.",
      ],
    },
    href: "https://yoom-meeting-two.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/conferecing-app.avif",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Stream.io", path: "/assets/logos/stream.svg" },
      { id: 4, name: "Clerk", path: "/assets/logos/clerk.svg" },
      { id: 5, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 6, name: "shadcn/ui", path: "/assets/logos/shadcn.svg" },
    ],
  },
  {
    id: 2,
    title: {
      id: "AI Expense Tracker",
      en: "AI Expense Tracker",
    },
    description: {
      id: "Aplikasi pencatat pengeluaran pribadi yang otomatis mengelompokkan transaksi dan memberi ringkasan keuangan dengan bantuan AI.",
      en: "Personal expense tracker that categorizes spending automatically and summarizes financial habits with AI.",
    },
    subDescription: {
      id: [
        "Membangun aplikasi full-stack dengan Next.js App Router dan TypeScript.",
        "Mengamankan login dan manajemen sesi pengguna lewat Clerk.",
        "Mengelola data pengeluaran dan riwayat transaksi di database menggunakan Prisma ORM.",
        "Mengintegrasikan model AI lewat OpenRouter/Gemini API untuk kategorisasi otomatis dan catatan ringkasan pengeluaran.",
        "Menampilkan grafik pengeluaran dengan Chart.js dan antarmuka responsif memakai Tailwind CSS.",
      ],
      en: [
        "Built a full-stack expense tracker with Next.js App Router and TypeScript.",
        "Handled user authentication and session management with Clerk.",
        "Managed expense records and transaction history using Prisma ORM.",
        "Added automatic expense categorization and spending insights via LLM API integration.",
        "Visualized monthly breakdowns with Chart.js in a responsive Tailwind CSS interface.",
      ],
    },
    href: "https://ai-expanse-tracker-next-js.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/aiexpenses.avif",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 3, name: "Prisma", path: "/assets/logos/prisma.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 5, name: "Clerk", path: "/assets/logos/clerk.svg" },
      { id: 6, name: "openRouter", path: "/assets/logos/openrouter.svg" },
    ],
  },
  {
    id: 4,
    title: {
      id: "Shopee Clone",
      en: "Shopee Clone",
    },
    description: {
      id: "Tiruan halaman e-commerce Shopee dengan katalog produk dinamis, flash sale, kategori, dan halaman detail produk.",
      en: "Frontend replica of Shopee featuring a dynamic home feed, category browser, flash-sale section, and product detail pages.",
    },
    subDescription: {
      id: [
        "Membangun tampilan e-commerce dengan Next.js App Router dan React.",
        "Menata layout responsif untuk layar desktop maupun ponsel menggunakan Tailwind CSS dan MUI.",
        "Membuat komponen kartu produk, daftar kategori, dan blok flash sale yang bisa dipakai ulang di beberapa halaman.",
        "Menambahkan navigasi kategori, pencarian produk, dan tampilan detail item dari data produk dinamis.",
      ],
      en: [
        "Built the storefront pages using Next.js App Router and React.",
        "Styled responsive desktop and mobile layouts with Tailwind CSS and Material UI.",
        "Created reusable product cards, category grids, and flash-sale sections across pages.",
        "Wired up product search, category navigation, and dynamic item detail views.",
      ],
    },
    href: "https://shopee-clone-kappa-five.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/shopee-clone.avif",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "MUI", path: "/assets/logos/mui.svg" },
    ],
  },
  {
    id: 5,
    title: {
      id: "Company Website (Jasa Pindahan)",
      en: "Moving Company Website",
    },
    description: {
      id: "Website profil perusahaan jasa pindahan yang menampilkan daftar layanan, jenis armada truk, testimoni klien, dan portofolio pekerjaan.",
      en: "Company profile website for a professional moving service showcasing service tiers, truck fleets, client testimonials, and past jobs.",
    },
    subDescription: {
      id: [
        "Membangun website profil perusahaan menggunakan Next.js App Router dan JavaScript.",
        "Merancang tampilan responsif untuk ponsel dan desktop dengan Tailwind CSS.",
        "Menampilkan informasi layanan pindahan domestik, internasional, dan relokasi kantor.",
        "Menyediakan katalog armada truk (bak terbuka, box, dan cooler) beserta spesifikasinya.",
        "Menyertakan bagian testimoni pelanggan, portofolio proyek, dan profil perusahaan.",
      ],
      en: [
        "Built the company website with Next.js App Router and JavaScript.",
        "Styled responsive layouts for mobile and desktop using Tailwind CSS.",
        "Presented domestic moving, international shipping, and office relocation services.",
        "Listed available truck fleets (open-bed, box, and refrigerated cooler trucks) with clear specs.",
        "Included client testimonials, completed project highlights, and company overview sections.",
      ],
    },
    href: "https://lds-mover-website.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/lds-mover-website.avif",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/logos/nextjs.svg" },
      { id: 2, name: "JavaScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 7,
    title: {
      id: "URL Shortener",
      en: "URL Shortener",
    },
    description: {
      id: "Aplikasi web untuk memendekkan tautan panjang menjadi kode 5 karakter dengan caching Redis dan pencatatan statistik klik.",
      en: "Web app that shortens long URLs into 5-character links backed by Redis caching and per-click request analytics.",
    },
    subDescription: {
      id: [
        "Membangun backend REST API memakai Express.js dengan koneksi PostgreSQL dan Redis.",
        "Memakai Redis untuk meng-cache tautan populer supaya proses redirect lebih cepat.",
        "Mencatat detail akses setiap tautan pendek (IP, User-Agent, dan referrer) untuk halaman analitik.",
        "Mengembangkan frontend React menggunakan TanStack Router, TanStack Query, dan TanStack Form.",
        "Membuat UI retro 8-bit dengan font Press Start 2P, dukungan mode gelap/terang, serta animasi circuit board memakai Framer Motion.",
      ],
      en: [
        "Built the REST API backend with Express.js connected to PostgreSQL and Redis.",
        "Cached frequently accessed short links in Redis to speed up redirects.",
        "Logged incoming visits (IP, User-Agent, and referrer) for link analytics.",
        "Built the React frontend with TanStack Router, TanStack Query, and TanStack Form.",
        "Designed an 8-bit retro UI using Press Start 2P, dark/light theme support, and a Framer Motion circuit-board background.",
      ],
    },
    href: "https://url-shortener-app-nu.vercel.app/",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/shortener-app.avif",
    tags: [
      { id: 1, name: "Express.js", path: "/assets/logos/express.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "PostgreSQL", path: "/assets/logos/postgresql.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 5, name: "TypeScript", path: "/assets/logos/typescript.svg" },
      { id: 6, name: "Vite", path: "/assets/logos/vitejs.svg" },
    ],
  },
];

export function getProjects(lang = "id") {
  const key = lang === "en" ? "en" : "id";
  return myProjects.map((project) => ({
    ...project,
    title: project.title[key],
    description: project.description[key],
    subDescription: project.subDescription[key],
  }));
}

export const mySocials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/6285111426077",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/faridiskandar26",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/faridiskndr.dev/",
    icon: "/assets/socials/instagram.svg",
  },
  {
    name: "Email",
    href: "mailto:fariditb159@gmail.com",
    icon: "/assets/socials/mail.png",
  },
];

export const experiences = [
  {
    title: {
      id: "Full-Stack Developer",
      en: "Full-Stack Developer",
    },
    job: "PT. Edukarir Global Nusantara",
    date: {
      id: "Oktober 2025 – September 2026",
      en: "October 2025 – September 2026",
    },
    contents: {
      id: [
        "Mengimplementasikan dan mengonfigurasi modul Odoo ERP (HRM & LMS) sesuai alur operasional perusahaan, meliputi kustomisasi workflow, integrasi antar-modul, dan sinkronisasi data ke PostgreSQL.",
        "Membangun endpoint REST API dalam sprint Agile memakai Node.js dan TypeScript, lengkap dengan validasi data end-to-end menggunakan Zod serta penanganan error terpusat.",
        "Mengoptimalkan pipeline deployment dengan container Docker berbasis image Node Alpine, memangkas ukuran build dan mempercepat rilis hingga 30%.",
        "Menjaga stabilitas rilis dari lingkungan staging ke produksi lewat review kode, pemantauan log container, dan perbaikan bug pasca-deployment.",
      ],
      en: [
        "Implemented and configured Odoo ERP modules (HRM and LMS) to match company workflows, covering process customization, cross-module integration, and PostgreSQL data sync.",
        "Built REST API endpoints in Agile sprints with Node.js and TypeScript, enforcing end-to-end Zod input validation and centralized error handling.",
        "Optimized the deployment pipeline using Node Alpine Docker containers, reducing build size and speeding up releases by 30%.",
        "Maintained release stability from staging to production through code reviews, container log monitoring, and post-deployment debugging.",
      ],
    },
  },
  {
    title: {
      id: "Magang – IT Operations",
      en: "IT Operations Intern",
    },
    job: "PT. Edukarir Global Nusantara",
    date: {
      id: "Juli 2025 – September 2025",
      en: "July 2025 – September 2025",
    },
    contents: {
      id: [
        "Mengoperasikan dan memelihara Learning Management System (LMS) berbasis Moodle, termasuk pengelolaan akun pengguna, peran dan hak akses, serta penataan konten belajar.",
        "Mengelola container pada klaster Docker Swarm, mencakup deployment layanan, penyesuaian jumlah replika, pemantauan status service, dan penelusuran masalah saat layanan gagal.",
        "Menjalankan alur kerja rekayasa perangkat lunak di lingkungan kerja nyata menggunakan Git, analisis log aplikasi, serta prosedur deployment ke staging dan produksi.",
      ],
      en: [
        "Operated and maintained the Moodle-based Learning Management System (LMS), managing user accounts, role permissions, and course content structure.",
        "Managed containerized services on a Docker Swarm cluster, handling deployments, replica scaling, health checks, and troubleshooting failed services.",
        "Applied daily software engineering workflows in production, including Git version control, application log analysis, and staging-to-production deployment procedures.",
      ],
    },
  },
];

export function getExperiences(lang = "id") {
  const key = lang === "en" ? "en" : "id";
  return experiences.map((item) => ({
    ...item,
    title: item.title[key],
    date: item.date[key],
    contents: item.contents[key],
  }));
}

export const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://robohash.org/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://robohash.org/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://robohash.org/john",
  },
  {
    name: "Alice",
    username: "@alice",
    body: "This is hands down the best thing I've experienced. Highly recommend!",
    img: "https://robohash.org/alice",
  },
  {
    name: "Bob",
    username: "@bob",
    body: "Incredible work! The attention to detail is phenomenal.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Charlie",
    username: "@charlie",
    body: "This exceeded all my expectations. Absolutely stunning!",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Dave",
    username: "@dave",
    body: "Simply breathtaking. The best decision I've made in a while.",
    img: "https://robohash.org/dave",
  },
  {
    name: "Eve",
    username: "@eve",
    body: "So glad I found this. It has changed the game for me.",
    img: "https://robohash.org/eve",
  },
];
