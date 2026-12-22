export const myProjects = [
  {
    id: 11,
    title: "SHUJU: Fajar Hanakage — ASCII Pixel-Art Samurai Game",
    description:
      "Game aksi samurai ASCII pixel art berbasis browser dengan Canvas 2D dan TypeScript: bertahan dari 4 gelombang Klan Arashigawa hingga mengalahkan Kapten Arashigawa.",
    subDescription: [
      "Membangun game aksi proyeksi 3/4 oblique sepenuhnya di browser menggunakan TypeScript, Vite, dan HTML5 Canvas 2D tanpa library runtime atau aset eksternal.",
      "Merancang sistem tempur responsif: kombo 3 tebasan dengan input buffer, dash 2 charge dengan Perfect Dodge (slow-motion & tebasan kritis), parry berjendela 0,18 detik yang memantulkan panah, serta serangan merah tak terparri.",
      "Mengimplementasikan 3 jurus Resolve (Tebasan Bulan, Topan Bambu, Fajar Terakhir) dan 5 tipe musuh termasuk bos Kapten Arashigawa pada gelombang ke-4.",
      "Mengoptimalkan performa 60 Hz fixed-timestep dengan framebuffer virtual 640×360 (nearest-neighbour), atlas font bitmap 5×7 berwarna, layer peta desa statis offscreen, dan object pooling untuk partikel maupun proyektil.",
      "Membangun navigasi AI memakai flow field BFS 8-arah dan line-of-sight DDA eksak pada peta 120×64 sel, dilengkapi sintesis SFX WebAudio serta kontrol sentuh otomatis di perangkat mobile.",
      "Menyertakan 14 unit test Node untuk memverifikasi cakupan font, sprite ASCII, geometri proyeksi, line-of-sight DDA, keterjangkauan flow field, dan state machine Shuju.",
    ],
    href: "https://game-pixel-art.vercel.app/",
    repoUrl: "https://github.com/frdiskandar/shuju-fajar-hanakage",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/hanakage.avif",
    tags: [
      {
        id: 1,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 2,
        name: "Canvas 2D",
        path: "/assets/logos/html5.svg",
      },
      {
        id: 3,
        name: "Vite",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
  {
    id: 10,
    title: "nusa — Agentic AI Terminal Coding Agent",
    description:
      "Coding agent interaktif berbasis terminal yang bisa membaca, menulis, dan mengeksekusi file — dengan model OpenAI-compatible pilihan sendiri atau agent eksternal lewat Agent Client Protocol.",
    subDescription: [
      "Membangun coding agent terminal dengan TypeScript dan Ink (React 19) TUI: streaming jawaban, kartu tool yang bisa dilipat, diff inline, rencana, modal izin, tema, dan command palette.",
      "Menjalankan agent LangGraph milik sendiri terhadap endpoint OpenAI-compatible mana pun (base URL + nama model), tanpa vendor lock-in atau daftar provider hardcoded.",
      "Menyatukan dua backend agent — lokal dan eksternal — ke satu normalized event stream, sehingga ACP agent seperti Claude Code, Gemini CLI, Codex, OpenCode, Cursor, Copilot, dan goose tampil dengan UI yang sama.",
      "Menaruh setiap aksi yang mengubah state di balik permission gate dengan mode ask / auto / deny, plus auto-approve untuk tool read-only seperti read_file, list_dir, glob, dan grep.",
      "Menerapkan arsitektur hexagonal berlapis (domain, application, adapters, ui) yang dijaga dependency-cruiser, dengan target/port bersih dan hanya composition root yang boleh meng-import adapter.",
      "Membangun konfigurasi berlapis (defaults, global config, .nusa.json proyek, env, flag CLI) dengan schema zod dan perintah `nusa config` yang menunjukkan asal setiap nilai serta menyamarkan secret.",
      "Menyediakan mode headless (nusa run / -p, output JSON) untuk CI, wizard setup clack, serta preset ACP custom berisi command, args, dan env agent.",
    ],
    href: "https://github.com/frdiskandar/Agentic-AI",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/aiagent.webm",
    tags: [
      {
        id: 1,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "Node.js",
        path: "/assets/logos/nodejs.svg",
      },
    ],
  },
  {
    id: 9,
    title: "Pomodoro — Pixel-Art Focus Timer",
    description:
      "Aplikasi pomodoro bergaya pixel-art untuk Android, iOS, dan web: timer 48 blok, siklus istirahat otomatis, todolist, dan statistik produktivitas.",
    subDescription: [
      "Membangun aplikasi lintas platform Android, iOS, dan web menggunakan Expo SDK 58, React Native, TypeScript, dan Expo Router.",
      "Merancang timer 48 blok dengan mode fokus, istirahat pendek, dan istirahat panjang, lengkap dengan siklus otomatis serta istirahat panjang setiap N sesi yang bisa diatur.",
      "Menyimpan timer berbasis timestamp absolut sehingga sesi tetap berjalan dan tercatat walau aplikasi ditutup.",
      "Membangun todolist (tambah, centang, hapus, pilih tugas aktif) yang menambah hitungan pomodoro per tugas, plus statistik hari/minggu/bulan dengan grafik aktivitas per jam dan per hari.",
      "Mengimplementasikan notifikasi lokal (expo-notifications) dan isyarat suara chiptune (expo-audio), dengan kanal notifikasi Android hening saat aplikasi terbuka agar suara tidak dobel.",
      "Memisahkan state data dan state timer pada reducer + context agar UI tidak re-render setiap tick, dan menyimpan seluruh data secara lokal dengan AsyncStorage tanpa akun atau sinkronisasi.",
      "Membuat seluruh aset ikon, splash, dan suara secara prosedural lewat script Python supaya tetap tajam pada grid pixel.",
    ],
    href: "https://github.com/frdiskandar/pomodoro-app",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/pomoapp.webm",
    tags: [
      {
        id: 1,
        name: "React Native",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
    ],
  },
  {
    id: 3,
    title: "IFLIX — Watch Together Streaming Platform",
    description:
      "Clone streaming ala Netflix dengan fitur watch-together: satu room menonton satu video di posisi yang sama, tersinkron real-time.",
    subDescription: [
      "Membangun platform streaming watch-together dengan React 19 + Vite + TypeScript di frontend dan Go (stdlib) di backend.",
      "Menjadikan backend otoritas tunggal room state (videoId, positionMs, playing, version) dengan sinkronisasi WebSocket (Gorilla) ke semua anggota room.",
      "Mengimplementasikan kontrol play / pause / seek / change video yang disebar real-time dengan resolusi konflik last-writer-wins pada version.",
      "Memproxy konten film/series dari upstream API lewat backend Go dengan cache 1 jam (Redis jika ada, in-memory jika tidak) dan alur play-info → claim → redeem.",
      "Mendukung multi-replica via RabbitMQ + Docker Compose + Nginx dengan kontrak tunggal di proto (rooms.ws.json + homepage.openapi.json). Live demo: https://iflix-lyart.vercel.app.",
    ],
    href: "https://github.com/frdiskandar/iflix",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/iflix.webp",
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 2,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 3,
        name: "Golang",
        path: "/assets/logos/golang.svg",
      },
      {
        id: 4,
        name: "Vite",
        path: "/assets/logos/vitejs.svg",
      },
      {
        id: 5,
        name: "Docker",
        path: "/assets/logos/docker.svg",
      },
    ],
  },
   {
    id: 8,
    title: "Database from Scratch (TS)",
    description:
      "membuat Database engine dari nol untuk mendalami internal basis data — cara data ditulis, disimpan, dan diambil dari memori maupun disk.",
    subDescription: [
      "Membangun RDBMS mini ala SQLite dari nol menggunakan TypeScript tanpa library eksternal.",
      "Merancang page-based persistent storage 4096 byte per page dengan single-file binary (db.bin).",
      "Mengimplementasikan serialisasi record untuk tipe INT, FLOAT, TEXT, dan BOOL.",
      "Membangun SQL lexer, parser, dan executor untuk CREATE TABLE, INSERT, SELECT + WHERE, UPDATE, dan DELETE.",
      "Menerapkan soft delete flag dan UPDATE via DELETE + INSERT untuk operasi data.",
    ],
    href: "https://github.com/frdiskandar/database-from-scratch-ts",
    logo: "/assets/logos/typescript.svg",
    image: "/assets/projects/database_fs.gif",
    tags: [
      {
        id: 1,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/logos/nodejs.svg",
      },
    ],
  },
  {
    id: 6,
    title: "Connferecing-app (zoom clone)",
    description:
      "Aplikasi web conferencing real-time untuk membuat, menjadwalkan, dan bergabung ke meeting video dengan autentikasi aman.",
    subDescription: [
      "Developed a real-time conferencing web application using Next.js 16 App Router and TypeScript.",
      "Implemented secure authentication and route protection with Clerk.",
      "Integrated Stream.io Video SDK for instant meeting, scheduled meeting, personal room, and join-by-link flows.",
      "Generated Stream authentication tokens securely on the server using Next.js Server Actions.",
      "Built a responsive and modern meeting interface with Tailwind CSS, shadcn/ui, and Stream video components.",
    ],
    href: "https://yoom-meeting-two.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/conferecing-app.avif",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/nextjs.svg",
      },
      {
        id: 2,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 3,
        name: "Stream.io",
        path: "/assets/logos/stream.svg",
      },
      {
        id: 4,
        name: "Clerk",
        path: "/assets/logos/clerk.svg",
      },
      {
        id: 5,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 6,
        name: "shadcn/ui",
        path: "/assets/logos/shadcn.svg",
      },
    ],
  },
  {
    id: 2,
    title: "AI Expense Tracker",
    description:
      "A modern web application for tracking and analyzing personal expenses with the help of artificial intelligence (AI).",
    subDescription: [
      "Developed a full-stack web application using Next.js App Router and TypeScript.",
      "Implemented a secure authentication system with Clerk integration.",
      "Used Prisma ORM to manage expense data and transaction history.",
      "Provided intelligent financial insights and automatic categorization with Google Gemini API integration.",
      "Designed a modern, responsive, and intuitive user interface using Tailwind CSS and Chart.js for data visualization.",
    ],
    href: "https://ai-expanse-tracker-next-js.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/aiexpenses.avif",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/nextjs.svg",
      },
      {
        id: 2,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 3,
        name: "Prisma",
        path: "/assets/logos/prisma.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 5,
        name: "Clerk",
        path: "/assets/logos/clerk.svg",
      },
      {
        id: 6,
        name: "openRouter",
        path: "/assets/logos/openrouter.svg",
      },
    ],
  },
  {
    id: 4,
    title: "Shopee Clone",
    description:
      "Replika platform e-commerce Shopee yang menampilkan halaman beranda dinamis dan detail produk, dengan fokus pada pengalaman pengguna yang bersih dan responsif.",
    subDescription: [
      "Membangun aplikasi web menggunakan Next.js App Router dan React untuk struktur yang modern dan efisien.",
      "Menerapkan desain antarmuka pengguna (UI) yang responsif dengan Tailwind CSS, memastikan tampilan yang optimal di berbagai perangkat.",
      "Mengembangkan komponen modular seperti kartu produk, kategori, dan flash sale untuk reusabilitas dan skalabilitas.",
      "Mengintegrasikan fitur navigasi dan pencarian, serta menampilkan data produk dinamis untuk pengalaman berbelanja yang realistis.",
    ],
    href: "https://shopee-clone-kappa-five.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/shopee-clone.avif",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/nextjs.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 4,
        name: "MUI",
        path: "/assets/logos/mui.svg",
      },
    ],
  },
  {
    id: 5,
    title: "Company Website",
    description:
      "Aplikasi website statis yang dirancang untuk perusahaan jasa pindahan profesional, menampilkan layanan, armada, dan portofolio perusahaan.",
    subDescription: [
      "Mengembangkan website yang cepat dan efisien menggunakan Next.js App Router dan JavaScript.",
      "Merancang antarmuka pengguna yang modern dan responsif dengan Tailwind CSS untuk pengalaman yang optimal di berbagai perangkat.",
      "Menampilkan berbagai layanan pindahan, seperti domestik, internasional, dan pemindahan kantor.",
      "Menyediakan informasi detail tentang armada truk yang tersedia (bak, box, dan cooler) untuk memenuhi kebutuhan pelanggan yang beragam.",
      "Menambahkan fitur-fitur seperti testimoni klien, portofolio proyek, dan profil perusahaan untuk membangun kredibilitas.",
    ],
    href: "https://lds-mover-website.vercel.app/",
    logo: "/assets/logos/nextjs.svg",
    image: "/assets/projects/lds-mover-website.avif",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/nextjs.svg",
      },
      {
        id: 2,
        name: "JavaScript",
        path: "/assets/logos/javascript.svg",
      },
      {
        id: 3,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 7,
    title: "URL Shortener",
    description:
      "Aplikasi web untuk mempersingkat tautan panjang menjadi tautan pendek (5 karakter) yang mudah dibagikan, dilengkapi caching Redis dan analitik request.",
    subDescription: [
      "Mengembangkan backend REST API menggunakan Express.js dengan arsitektur modular dan koneksi PostgreSQL + Redis.",
      "Menerapkan caching Redis untuk URL populer g mempercepat waktu redirect secara signifikan.",
      "Mencatat setiap akses URL pendek secara detail (IP, User-Agent, referrer) untuk analitik request.",
      "Membangun frontend React modern dengan TanStack Router, TanStack Query, dan TanStack Form.",
      "Merancang desain UI retro 8-bit dengan font Press Start 2P serta dukungan dark/light mode.",
      "Mengintegrasikan animasi circuit board interaktif di halaman utama menggunakan Framer Motion.",
    ],
    href: "https://url-shortener-app-nu.vercel.app/",
    logo: "/assets/logos/react.svg",
    image: "/assets/projects/shortener-app.avif",
    tags: [
      {
        id: 1,
        name: "Express.js",
        path: "/assets/logos/express.svg",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/logos/react.svg",
      },
      {
        id: 3,
        name: "PostgreSQL",
        path: "/assets/logos/postgresql.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
      {
        id: 5,
        name: "TypeScript",
        path: "/assets/logos/typescript.svg",
      },
      {
        id: 6,
        name: "Vite",
        path: "/assets/logos/vitejs.svg",
      },
    ],
  },
];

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
    title: "Full-Stack TypeScript Developer",
    job: "PT. Edukaarir Global Nusantara",
    date: "July 2025 – Sep 2026",
    contents: [
      "Developed a multi-tenant architecture for HRM and LMS ecosystems using Next.js on the client side and Node.js on the server side, serving 100+ users.",
      "Designed complex relational schemas on PostgreSQL and implemented type-safe database queries using Prisma ORM for Enterprise Resource Planning (ERP) module efficiency.",
      "Optimized the deployment pipeline using Docker containerization with Node Alpine base images, reducing build size and increasing release speed by 30%.",
      "Collaborated in Agile sprints to build solid REST API endpoints with end-to-end data validation using Zod and centralized error handling.",
    ],
  },
];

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
