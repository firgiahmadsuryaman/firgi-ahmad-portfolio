(function () {
  'use strict';

  var requestedProfile = new URLSearchParams(window.location.search).get('profile');
  var ACTIVE_PROFILE = ['ai-agent', 'frontend', 'keibi', 'alignerr'].indexOf(requestedProfile) !== -1 ? requestedProfile : 'graduate';
  var STORAGE_KEY = ACTIVE_PROFILE === 'ai-agent'
    ? 'firgi_cv_ai_agent_v1'
    : ACTIVE_PROFILE === 'frontend'
      ? 'firgi_cv_frontend_v1'
      : ACTIVE_PROFILE === 'keibi'
        ? 'firgi_cv_keibi_v1'
        : ACTIVE_PROFILE === 'alignerr'
          ? 'firgi_cv_alignerr_v1'
          : 'firgi_cv_builder_v1';
  var DEFAULT_DATA = {
    template: 'ats',
    fontFamily: 'inter',
    fontScale: 'standard',
    accentColor: '#172b45',
    photo: '',
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: '',
    experiences: [],
    educations: [],
    certifications: [],
    skills: '',
    languages: '',
    inputLanguage: 'id',
    documentLanguage: 'id',
    demoMode: false,
    demoType: '',
    translatedFields: {},
    translatedSignature: ''
  };

  var SAMPLE_GRADUATE_ID = {
    template: 'ats', fontFamily: 'inter', fontScale: 'standard', accentColor: '#172b45', photo: '',
    name: 'NADIA PUTRI (CONTOH)', title: 'Junior Software Developer',
    email: 'nadia.putri@example.com', phone: '08xx-xxxx-xxxx', location: 'Bandar Lampung',
    linkedin: 'linkedin.com/in/contoh-nadia', website: 'github.com/contoh-nadia',
    summary: 'Mahasiswa Informatika tingkat akhir yang memiliki minat dalam pengembangan aplikasi web, backend, dan pengelolaan basis data. Terbiasa bekerja dalam tim proyek perkuliahan, menyusun kebutuhan aplikasi, membangun fitur, serta melakukan pengujian dasar. Ingin mengembangkan kemampuan sebagai Junior Software Developer.',
    experiences: [
      { role: 'Anggota Tim Pengembang', company: 'Proyek Kuliah — Aplikasi Inventaris Kampus (Contoh)', period: '2025', location: 'Bandar Lampung', bullets: ['Membangun halaman pengelolaan data barang menggunakan HTML, CSS, dan JavaScript.', 'Membantu merancang tabel basis data dan menghubungkan formulir dengan proses penyimpanan.', 'Melakukan pengujian alur tambah, ubah, dan hapus data bersama anggota tim.'] },
      { role: 'Staf Divisi Acara', company: 'Organisasi Mahasiswa Informatika (Contoh)', period: '2024 – 2025', location: 'Bandar Lampung', bullets: ['Membantu menyusun agenda kegiatan dan koordinasi kebutuhan acara.', 'Berkolaborasi dengan anggota divisi lain untuk memastikan kegiatan berjalan sesuai jadwal.'] },
      { role: 'Relawan Koordinator Publikasi', company: 'Seminar Teknologi Kampus (Contoh)', period: '2024', location: 'Bandar Lampung', bullets: ['Menyiapkan informasi kegiatan untuk kanal media sosial organisasi.', 'Membantu dokumentasi dan distribusi materi publikasi kepada peserta.'] }
    ],
    educations: [
      { school: 'Universitas Contoh Lampung', degree: 'S1 Informatika | IPK 3,75/4,00 (Contoh)', period: '2022 – 2026', location: 'Bandar Lampung', note: 'Proyek akhir: Pengembangan aplikasi inventaris berbasis web (Contoh).' }
    ],
    certifications: [
      { name: 'Dasar Git dan GitHub (Contoh)', issuer: 'Program Pelatihan Contoh', year: '2025' }
    ],
    skills: 'HTML, CSS, JavaScript, Python, SQL, Git, Komunikasi, Kerja tim, Pemecahan masalah',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Intermediate',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true, demoType: 'graduate'
  };

  var SAMPLE_PROFESSIONAL_ID = {
    template: 'executive', fontFamily: 'inter', fontScale: 'standard', accentColor: '#1d4ed8', photo: '',
    name: 'ANDIKA PRATAMA (CONTOH)', title: 'Digital Marketing Specialist',
    email: 'andika.pratama@example.com', phone: '08xx-xxxx-xxxx', location: 'Jakarta, Indonesia',
    linkedin: 'linkedin.com/in/contoh-andika', website: 'portfolio.example',
    summary: 'Profesional pemasaran digital dengan pengalaman simulasi dalam pengelolaan kampanye media sosial, penyusunan kalender konten, dan analisis performa. Terbiasa bekerja dengan target, membuat laporan berkala, dan berkolaborasi dengan tim kreatif untuk meningkatkan kualitas komunikasi digital.',
    experiences: [
      { role: 'Digital Marketing Specialist', company: 'Perusahaan Simulasi Nusantara (Contoh)', period: '2023 – 2025', location: 'Jakarta', bullets: ['Menyusun kalender konten bulanan untuk beberapa kanal media sosial.', 'Memantau jangkauan, interaksi, dan performa kampanye menggunakan dashboard analitik.', 'Berkolaborasi dengan tim desain untuk menyiapkan materi promosi sesuai brief.'] },
      { role: 'Social Media Intern', company: 'Studio Kreatif Contoh', period: '2022 – 2023', location: 'Jakarta', bullets: ['Membantu penjadwalan konten dan riset tren industri.', 'Menyusun rekap mingguan performa konten untuk evaluasi tim.'] },
      { role: 'Content Marketing Associate', company: 'Mitra Digital Contoh', period: '2021 – 2022', location: 'Jakarta', bullets: ['Menulis dan mengoptimalkan deskripsi produk untuk kanal digital.', 'Membantu menyiapkan laporan performa konten dan rekomendasi editorial.'] }
    ],
    educations: [
      { school: 'Universitas Contoh Indonesia', degree: 'S1 Ilmu Komunikasi | IPK 3,70/4,00 (Contoh)', period: '2018 – 2022', location: 'Jakarta', note: 'Fokus pembelajaran: komunikasi digital dan strategi media.' }
    ],
    certifications: [
      { name: 'Digital Marketing Fundamentals (Contoh)', issuer: 'Lembaga Pelatihan Contoh', year: '2023' }
    ],
    skills: 'Content Strategy, Social Media, SEO Dasar, Google Analytics, Copywriting, Presentasi, Kolaborasi',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Professional Working Proficiency',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true, demoType: 'professional'
  };

  var SAMPLE_GRADUATE_EN = {
    template: 'ats', fontFamily: 'inter', fontScale: 'standard', accentColor: '#172b45', photo: '',
    name: 'NADIA PUTRI (SAMPLE)', title: 'Junior Software Developer',
    email: 'nadia.putri@example.com', phone: '+62 8xx-xxxx-xxxx', location: 'Bandar Lampung, Indonesia',
    linkedin: 'linkedin.com/in/sample-nadia', website: 'github.com/sample-nadia',
    summary: 'Final-year Informatics student interested in web application development, backend engineering, and database management. Experienced in academic team projects, translating requirements into application features, and performing basic software testing. Seeking an opportunity to grow as a Junior Software Developer.',
    experiences: [
      { role: 'Development Team Member', company: 'Campus Inventory Web App — Academic Project (Sample)', period: '2025', location: 'Bandar Lampung', bullets: ['Built inventory management pages using HTML, CSS, and JavaScript.', 'Helped design database tables and connect forms to data persistence workflows.', 'Tested create, update, and delete workflows with the project team.'] },
      { role: 'Event Division Staff', company: 'Informatics Student Organization (Sample)', period: '2024 – 2025', location: 'Bandar Lampung', bullets: ['Helped prepare event schedules and coordinate event requirements.', 'Collaborated with other divisions to keep activities on schedule.'] },
      { role: 'Volunteer Communications Coordinator', company: 'Campus Technology Seminar (Sample)', period: '2024', location: 'Bandar Lampung', bullets: ['Prepared event announcements for the student organization’s social channels.', 'Assisted with event documentation and distribution of information to attendees.'] }
    ],
    educations: [
      { school: 'Example University of Lampung', degree: 'B.Sc. in Informatics | GPA 3.75/4.00 (Sample)', period: '2022 – 2026', location: 'Bandar Lampung', note: 'Final project: Development of a web-based inventory application (Sample).' }
    ],
    certifications: [
      { name: 'Git and GitHub Fundamentals (Sample)', issuer: 'Example Training Program', year: '2025' }
    ],
    skills: 'HTML, CSS, JavaScript, Python, SQL, Git, Communication, Teamwork, Problem Solving',
    languages: 'Indonesian — Native\nEnglish — Intermediate',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true, demoType: 'graduate'
  };

  var SAMPLE_PROFESSIONAL_EN = {
    template: 'executive', fontFamily: 'inter', fontScale: 'standard', accentColor: '#1d4ed8', photo: '',
    name: 'ANDIKA PRATAMA (SAMPLE)', title: 'Digital Marketing Specialist',
    email: 'andika.pratama@example.com', phone: '+62 8xx-xxxx-xxxx', location: 'Jakarta, Indonesia',
    linkedin: 'linkedin.com/in/sample-andika', website: 'portfolio.example',
    summary: 'Digital marketing professional with sample experience in social media campaign management, content calendar planning, and performance analysis. Comfortable working with targets, preparing periodic reports, and collaborating with creative teams to improve digital communications.',
    experiences: [
      { role: 'Digital Marketing Specialist', company: 'Nusantara Sample Company', period: '2023 – 2025', location: 'Jakarta', bullets: ['Prepared monthly content calendars for multiple social media channels.', 'Monitored reach, engagement, and campaign performance using analytics dashboards.', 'Worked with designers to prepare promotional materials based on project briefs.'] },
      { role: 'Social Media Intern', company: 'Example Creative Studio', period: '2022 – 2023', location: 'Jakarta', bullets: ['Assisted with content scheduling and industry trend research.', 'Prepared weekly content performance summaries for team reviews.'] },
      { role: 'Content Marketing Associate', company: 'Example Digital Partner', period: '2021 – 2022', location: 'Jakarta', bullets: ['Wrote and optimized product descriptions for digital channels.', 'Helped prepare content performance reports and editorial recommendations.'] }
    ],
    educations: [
      { school: 'Example University of Indonesia', degree: 'B.A. in Communication Studies | GPA 3.70/4.00 (Sample)', period: '2018 – 2022', location: 'Jakarta', note: 'Academic focus: digital communication and media strategy.' }
    ],
    certifications: [
      { name: 'Digital Marketing Fundamentals (Sample)', issuer: 'Example Training Institute', year: '2023' }
    ],
    skills: 'Content Strategy, Social Media, Basic SEO, Google Analytics, Copywriting, Presentations, Collaboration',
    languages: 'Indonesian — Native\nEnglish — Professional Working Proficiency',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true, demoType: 'professional'
  };

  var SAMPLE_AI_AGENT_ID = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Junior AI Developer | Python & LLM Applications',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Mahasiswa S1 Informatika Universitas Teknokrat Indonesia (2023–sekarang) dengan fondasi pengembangan Python, REST API, database relasional, pengujian otomatis, dan deployment Docker. Telah membangun aplikasi backend menggunakan Flask dan FastAPI serta menyiapkan lingkungan eksperimen LLM lokal dengan Ollama dan Open WebUI. Saat ini mengembangkan Firgi SEO Agent, proyek AI agent untuk merancang alur riset dan otomasi SEO dengan pengawasan manusia. Tertarik membangun aplikasi AI/LLM yang andal, terintegrasi API, dapat diuji, dan tetap berada dalam kendali pengguna.',
    experiences: [
      { role: 'Computer Vision Developer — Smart Attendance UTI (Prototipe)', company: 'Prototipe Sistem Presensi Akademik Berbasis Web', period: '2026', location: 'Indonesia', bullets: ['Mengembangkan prototipe presensi akademik berbasis Python dan Flask dengan alur dashboard Admin, Dosen, dan Mahasiswa.', 'Mengerjakan fitur pendaftaran wajah terpandu dan pencocokan profil wajah menggunakan OpenCV dan MediaPipe sebagai bagian dari verifikasi presensi.', 'Mengintegrasikan alur presensi QR code/token, validasi jendela waktu sesi, pencegahan presensi ganda, serta laporan dengan ekspor PDF dan Excel.', 'Proyek merupakan prototipe akademik; belum terhubung ke sistem akademik resmi dan pemeriksaan liveness masih berupa safeguard dasar, bukan anti-spoofing siap produksi.'] },
      { role: 'Local LLM Deployment & Experimentation (Proyek Lab Pribadi)', company: 'Lingkungan Inferensi LLM Lokal', period: '2026 – Sekarang', location: 'Indonesia', bullets: ['Menyiapkan Ollama dan Open WebUI pada Windows untuk menjalankan inferensi model bahasa lokal menggunakan GPU NVIDIA.', 'Mengeksplorasi penggunaan model lokal 8B serta pengaturan inferensi, panjang konteks, dan keterbatasan sumber daya perangkat untuk kebutuhan asisten AI.'] },
      { role: 'AI Agent Developer — Firgi SEO Agent (Dalam Pengembangan)', company: 'Proyek AI Agent Pribadi', period: '2026 – Sekarang', location: 'Indonesia', bullets: ['Merumuskan kebutuhan AI agent untuk riset kompetitor, audit SEO, perencanaan artikel, dan laporan performa website berkala.', 'Merancang alur pengambilan data Google Search Console dan Google Analytics 4; integrasi data dan otomasi agent masih dalam tahap pengembangan.', 'Menerapkan prinsip human-in-the-loop: rekomendasi dan perubahan website harus ditinjau serta disetujui pengguna sebelum diterapkan.'] },
      { role: 'Full-Stack Developer — MotoLedger (Proyek Mandiri)', company: 'Progressive Web App Manajemen Bisnis Internal', period: '2026 – Sekarang', location: 'Indonesia', bullets: ['Membangun PWA multi-pengguna menggunakan Python, Flask, SQLAlchemy, dan dukungan PostgreSQL untuk mengelola inventaris, modal pembelian, biaya operasional, arus kas, dan laporan.', 'Mengimplementasikan akses berbasis peran Owner, Admin, dan Viewer, target bulanan, analitik, migrasi database, serta alur impor, ekspor, dan pemulihan data.', 'Memvalidasi perubahan backend dengan pengujian otomatis pytest (36 tes lulus), serta mengemas aplikasi menggunakan Docker untuk deployment Linux.'] },
      { role: 'Backend Developer — WealthPilot (Proyek Mandiri)', company: 'Aplikasi Dashboard Keuangan Pribadi', period: '2026', location: 'Indonesia', bullets: ['Membangun aplikasi keuangan menggunakan Python, FastAPI, dan SQLite untuk mengelola transaksi, arus kas, target keuangan, dan pemantauan investasi.', 'Mengimplementasikan ledger transaksi, validasi saldo, perhitungan harga pokok rata-rata tertimbang, serta ekspor data CSV.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'S1 Informatika — Sedang menempuh pendidikan', period: '2023 – Sekarang', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'Python, Computer Vision, OpenCV, MediaPipe, Face Verification, Face Matching, Basic Liveness Checks, AI/LLM Application Fundamentals, Local LLM Inference, Ollama, Open WebUI, Prompt Design, AI Agent Workflow Design, Human-in-the-Loop, REST API Development, Flask, FastAPI, SQL, PostgreSQL, SQLite, SQLAlchemy, Database Design, Database Migrations, pytest, Docker, Docker Compose, Git, GitHub, Linux Fundamentals, Data Import/Export, Troubleshooting',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Intermediate',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true, demoType: 'ai-agent'
  };

  var SAMPLE_AI_AGENT_EN = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Junior AI Developer | Python & LLM Applications',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Informatics undergraduate at Universitas Teknokrat Indonesia (2023–present) with foundations in Python development, REST APIs, relational databases, automated testing, and Docker-based deployment. Built backend applications with Flask and FastAPI and configured a local LLM experimentation environment using Ollama and Open WebUI. Currently developing Firgi SEO Agent, a personal AI-agent project focused on SEO research workflows and human-reviewed automation. Interested in building reliable, API-integrated, testable AI/LLM applications with clear user oversight.',
    experiences: [
      { role: 'Computer Vision Developer — Smart Attendance UTI (Prototype)', company: 'Web-Based Academic Attendance Prototype', period: '2026', location: 'Indonesia', bullets: ['Developed a Python and Flask academic attendance prototype with separate Admin, Lecturer, and Student workflows.', 'Worked on guided face enrollment and face-profile matching using OpenCV and MediaPipe as part of attendance verification.', 'Implemented QR-code/token attendance flows, session time-window validation, duplicate-attendance checks, and PDF/Excel report exports.', 'This is an academic prototype, not connected to the university’s official academic system; liveness checks are basic safeguards, not production-grade anti-spoofing.'] },
      { role: 'Local LLM Deployment & Experimentation (Personal Lab Project)', company: 'Local LLM Inference Environment', period: '2026 – Present', location: 'Indonesia', bullets: ['Set up Ollama and Open WebUI on Windows to run local language-model inference on an NVIDIA GPU.', 'Explored an 8B local model and inference settings, context length, and hardware constraints for AI assistant use cases.'] },
      { role: 'AI Agent Developer — Firgi SEO Agent (In Development)', company: 'Personal AI Agent Project', period: '2026 – Present', location: 'Indonesia', bullets: ['Defined requirements for an AI agent supporting competitor research, SEO audits, article planning, and recurring website-performance reports.', 'Designed planned data workflows for Google Search Console and Google Analytics 4; data integration and agent automation remain in development.', 'Designed a human-in-the-loop workflow in which recommendations and website changes require user review and approval before implementation.'] },
      { role: 'Full-Stack Developer — MotoLedger (Independent Project)', company: 'Internal Business Management Progressive Web App', period: '2026 – Present', location: 'Indonesia', bullets: ['Built a multi-user PWA with Python, Flask, SQLAlchemy, and PostgreSQL support to manage inventory, purchasing capital, operating expenses, cash flow, and reports.', 'Implemented Owner, Admin, and Viewer access, monthly targets, analytics, database migrations, and data import, export, and restore workflows.', 'Validated backend changes with automated pytest coverage (36 tests passing) and packaged the application with Docker for Linux deployment.'] },
      { role: 'Backend Developer — WealthPilot (Independent Project)', company: 'Personal Finance Dashboard Application', period: '2026', location: 'Indonesia', bullets: ['Built a finance application with Python, FastAPI, and SQLite to manage transactions, cash flow, financial goals, and investment tracking.', 'Implemented transaction-ledger and balance-validation logic, weighted-average cost calculations, and CSV data exports.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'Bachelor of Informatics — In Progress', period: '2023 – Present', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'Python, Computer Vision, OpenCV, MediaPipe, Face Verification, Face Matching, Basic Liveness Checks, AI/LLM Application Fundamentals, Local LLM Inference, Ollama, Open WebUI, Prompt Design, AI Agent Workflow Design, Human-in-the-Loop, REST API Development, Flask, FastAPI, SQL, PostgreSQL, SQLite, SQLAlchemy, Database Design, Database Migrations, pytest, Docker, Docker Compose, Git, GitHub, Linux Fundamentals, Data Import/Export, Troubleshooting',
    languages: 'Indonesian — Native\nEnglish — Intermediate',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true, demoType: 'ai-agent'
  };

  var SAMPLE_FRONTEND_ID = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Frontend Developer | React, TypeScript & Next.js',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Mahasiswa Informatika Universitas Teknokrat Indonesia dengan pengalaman berbasis proyek dalam membangun antarmuka web interaktif dan aplikasi bisnis. Mengembangkan portofolio menggunakan React dan JavaScript, serta mengerjakan ekosistem aplikasi dengan Next.js, TypeScript, dan Tailwind CSS. Memahami pengembangan UI responsif, dashboard dan alur CRUD, aplikasi berbasis REST API, Git, serta penggunaan AI coding tools untuk mempercepat pekerjaan dengan tetap meninjau dan menguji perubahan. Tertarik membangun antarmuka produk yang andal, mudah digunakan, dan mudah dipelihara.',
    experiences: [
      { role: 'Frontend Developer — Personal Portfolio (Proyek Mandiri)', company: 'Personal Portfolio Website', period: '2026', location: 'Indonesia', bullets: ['Membangun website portofolio berbasis React dengan komponen antarmuka, navigasi, daftar proyek interaktif, filter kategori, dan detail proyek.', 'Mengembangkan layout dan styling responsif menggunakan JavaScript, HTML, CSS, Framer Motion, dan Lucide icons.', 'Mengelola konten proyek melalui data terstruktur dan menghubungkan halaman portofolio dengan GitHub serta halaman studi kasus.'] },
      { role: 'Frontend / Product Developer — WisataKu (Proyek)', company: 'SaiBumi Explore — Platform Pariwisata Lampung', period: '2026', location: 'Indonesia', bullets: ['Mengerjakan ekosistem produk yang mencakup web CMS berbasis Next.js App Router, TypeScript, dan Tailwind CSS, dengan dashboard statistik serta halaman pengelolaan destinasi dan kategori.', 'Mengembangkan alur antarmuka untuk manajemen konten, moderasi ulasan, pengelolaan pengguna, dan profil admin.', 'Bekerja dengan arsitektur aplikasi yang terhubung ke NestJS REST API dan PostgreSQL; CMS juga menyediakan fallback localStorage saat API tidak tersedia.'] },
      { role: 'Frontend / Full-Stack Developer — MotoLedger (Proyek Mandiri)', company: 'Internal Business Management PWA', period: '2026', location: 'Indonesia', bullets: ['Mengembangkan antarmuka PWA untuk operasional bisnis yang mencakup inventaris, pencatatan modal dan biaya, arus kas, tabungan, analitik, serta laporan.', 'Menerapkan alur workspace multi-pengguna dengan peran Owner, Admin, dan Viewer, termasuk pengalaman kerja yang berbeda berdasarkan hak akses.', 'Bekerja lintas frontend dan backend menggunakan JavaScript, Python, Flask, SQLAlchemy, dan PostgreSQL; turut mengembangkan alur pengujian serta deployment Docker.'] },
      { role: 'Web Application Developer — Attendance UTI (Prototipe)', company: 'Academic Attendance Web Application', period: '2026', location: 'Indonesia', bullets: ['Membangun prototipe aplikasi web dengan dashboard terpisah untuk Admin, Dosen, dan Mahasiswa.', 'Mengembangkan alur interaktif untuk jadwal, sesi presensi QR/token, pendaftaran dan verifikasi wajah, serta laporan kehadiran.', 'Menyediakan fitur ekspor laporan PDF dan Excel; proyek merupakan prototipe dan belum terhubung ke sistem akademik resmi universitas.'] },
      { role: 'AI Workflow & Product Developer — Firgi SEO Agent (Dalam Pengembangan)', company: 'Personal AI Agent for Website Operations', period: '2026 – Present', location: 'Indonesia', bullets: ['Merancang dan mengembangkan konsep personal AI agent untuk mendukung riset kompetitor, audit SEO, perencanaan konten, serta pemantauan performa website.', 'Menyiapkan alur kerja yang memanfaatkan data Google Search Console dan Google Analytics 4; integrasi dan otomasi agent masih dalam tahap pengembangan.', 'Merancang pendekatan human-in-the-loop: rekomendasi perubahan website dan konten ditinjau serta disetujui pengguna sebelum diterapkan.', 'Mendokumentasikan kebutuhan, prioritas, dan target evaluasi berkala agar otomasi dapat dikembangkan secara terukur dan dapat ditinjau.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'S1 Informatika — Sedang menempuh pendidikan', period: '2023 – Sekarang', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'React, Next.js, React Native Expo, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Web Design, UI Development, Interactive Dashboards, CRUD Interfaces, REST API Concepts, API-Connected Applications, Progressive Web Apps (PWA), localStorage, Git, GitHub, Framer Motion, Lucide Icons, Python, Flask, FastAPI, SQL, PostgreSQL, Docker, AI-Assisted Development',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Intermediate',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true, demoType: 'frontend'
  };

  var SAMPLE_FRONTEND_EN = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Frontend Developer | React, TypeScript & Next.js',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Informatics student at Universitas Teknokrat Indonesia with project-based experience building interactive web interfaces and business applications. Developed a React and JavaScript portfolio, and worked on application projects using Next.js, TypeScript, and Tailwind CSS. Familiar with responsive UI development, dashboards and CRUD workflows, REST API-based applications, Git, and using AI coding tools to accelerate development while reviewing and testing changes. Interested in building reliable, usable, and maintainable product interfaces.',
    experiences: [
      { role: 'Frontend Developer — Personal Portfolio (Independent Project)', company: 'Personal Portfolio Website', period: '2026', location: 'Indonesia', bullets: ['Built a React-based portfolio website with reusable interface components, navigation, interactive project listings, category filters, and project detail views.', 'Developed responsive layouts and styling using JavaScript, HTML, CSS, Framer Motion, and Lucide icons.', 'Managed project content through structured data and connected portfolio pages with GitHub repositories and project case studies.'] },
      { role: 'Frontend / Product Developer — WisataKu (Project)', company: 'SaiBumi Explore — Lampung Tourism Platform', period: '2026', location: 'Indonesia', bullets: ['Worked on a product ecosystem that includes a web CMS built with Next.js App Router, TypeScript, and Tailwind CSS, with analytics dashboards and destination/category management pages.', 'Developed interface workflows for content management, review moderation, user administration, and admin profile management.', 'Worked with an application architecture connected to a NestJS REST API and PostgreSQL; the CMS also provides a localStorage fallback when the API is unavailable.'] },
      { role: 'Frontend / Full-Stack Developer — MotoLedger (Independent Project)', company: 'Internal Business Management PWA', period: '2026', location: 'Indonesia', bullets: ['Developed PWA interfaces for business operations, including inventory, capital and expense records, cash flow, savings, analytics, and reporting.', 'Implemented multi-user workspace workflows with Owner, Admin, and Viewer roles, including role-specific access and experiences.', 'Worked across frontend and backend using JavaScript, Python, Flask, SQLAlchemy, and PostgreSQL; also contributed to test workflows and Docker deployment.'] },
      { role: 'Web Application Developer — Attendance UTI (Prototype)', company: 'Academic Attendance Web Application', period: '2026', location: 'Indonesia', bullets: ['Built a web application prototype with separate dashboards for Admin, Lecturers, and Students.', 'Developed interactive workflows for schedules, QR/token attendance sessions, face enrollment and verification, and attendance reports.', 'Provided PDF and Excel report exports; the project is a prototype and is not connected to the university’s official academic system.'] },
      { role: 'AI Workflow & Product Developer — Firgi SEO Agent (In Development)', company: 'Personal AI Agent for Website Operations', period: '2026 – Present', location: 'Indonesia', bullets: ['Planning and developing a personal AI-agent project to support competitor research, SEO audits, content planning, and website-performance monitoring.', 'Preparing workflows that use Google Search Console and Google Analytics 4 data; agent integration and automation are still in development.', 'Designing a human-in-the-loop approach in which website and content change recommendations are reviewed and approved by the user before implementation.', 'Documenting requirements, priorities, and recurring evaluation targets to support measurable and reviewable automation.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'Bachelor of Informatics — In Progress', period: '2023 – Present', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'React, Next.js, React Native Expo, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Web Design, UI Development, Interactive Dashboards, CRUD Interfaces, REST API Concepts, API-Connected Applications, Progressive Web Apps (PWA), localStorage, Git, GitHub, Framer Motion, Lucide Icons, Python, Flask, FastAPI, SQL, PostgreSQL, Docker, AI-Assisted Development',
    languages: 'Indonesian — Native\nEnglish — Intermediate',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true, demoType: 'frontend'
  };

  var SAMPLE_KEIBI_ID = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Software Engineer | Backend Systems & AI-Assisted Development',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Mahasiswa S1 Informatika Universitas Teknokrat Indonesia dengan pengalaman berbasis proyek dalam membangun layanan backend dan aplikasi bisnis berbasis data. Terbiasa mengembangkan aplikasi menggunakan Python, Flask, FastAPI, database relasional, SQLAlchemy, PostgreSQL/SQLite, REST API, Docker, dan pengujian otomatis. Pernah membangun alur ledger transaksi dan validasi saldo, proses impor/ekspor data, akses berbasis peran, serta migrasi database. Memiliki paparan proyek terhadap ekosistem aplikasi TypeScript dan memanfaatkan AI-assisted development untuk memecah tugas, mengiterasi implementasi, serta meninjau perubahan berdasarkan kebutuhan dan hasil pengujian. Tertarik membangun sistem bisnis yang andal dan alur kerja produk AI-native.',
    experiences: [
      { role: 'Full-Stack Developer — MotoLedger (Proyek Mandiri)', company: 'Progressive Web App Operasional Bisnis Internal', period: '2026 – Sekarang', location: 'Indonesia', bullets: ['Membangun PWA multi-pengguna menggunakan Python, Flask, SQLAlchemy, dan dukungan PostgreSQL untuk mengelola inventaris, modal pembelian, biaya operasional, ledger kas, tabungan, dan laporan usaha.', 'Mengimplementasikan akses Owner, Admin, dan Viewer, undangan anggota, target bulanan, analitik, dan alur kerja sesuai peran.', 'Mengembangkan serta memelihara migrasi database dan alur impor, ekspor, serta pemulihan data yang dapat diulang.', 'Memvalidasi perubahan backend dengan pengujian otomatis pytest (36 tes lulus) dan mengemas aplikasi menggunakan Docker untuk deployment Linux.'] },
      { role: 'Backend Developer — WealthPilot (Proyek Mandiri)', company: 'Dashboard Keuangan dan Investasi Pribadi', period: '2026', location: 'Indonesia', bullets: ['Membangun aplikasi Python, FastAPI, dan SQLite untuk pencatatan transaksi, pemantauan arus kas, target keuangan, dan investasi.', 'Mengimplementasikan logika ledger transaksi dan validasi saldo, perhitungan harga pokok rata-rata tertimbang, serta pemisahan modal investasi, nilai pasar, dan untung/rugi.', 'Menambahkan ekspor CSV dan tampilan data keuangan terstruktur agar catatan lebih mudah ditinjau dan dicocokkan.'] },
      { role: 'Pengembangan Software — WisataKu (Proyek)', company: 'Platform Pariwisata Lampung · API, Web CMS & Aplikasi Mobile', period: '2026', location: 'Indonesia', bullets: ['Berkontribusi pada ekosistem aplikasi yang terdokumentasi menggunakan NestJS, TypeScript, Prisma, dan PostgreSQL untuk REST API, serta CMS Next.js/TypeScript dan aplikasi React Native Expo.', 'Mendapatkan pengalaman berbasis proyek dengan backend bertipe, model data relasional, antarmuka yang terhubung API, dan alur pengelolaan konten.', 'Dokumentasi proyek mencakup pengelolaan destinasi, ulasan, administrasi pengguna, analitik, dan aplikasi klien yang saling terhubung.'] },
      { role: 'AI Workflow Developer — Firgi SEO Agent (Dalam Pengembangan)', company: 'Proyek AI Agent Pribadi', period: '2026 – Sekarang', location: 'Indonesia', bullets: ['Merancang alur kerja untuk riset kompetitor, audit SEO, perencanaan konten, dan laporan performa website berkala.', 'Merencanakan alur data yang memanfaatkan Google Search Console dan Google Analytics 4; integrasi dan otomasi agent masih dalam tahap pengembangan.', 'Merancang titik persetujuan manusia sebelum perubahan website atau konten diterapkan, serta menggunakan proses pengembangan berbantuan AI dengan peninjauan dan validasi.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'S1 Informatika — Sedang menempuh pendidikan', period: '2023 – Sekarang', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'Python, TypeScript (Pengalaman Proyek), JavaScript, SQL, PostgreSQL, SQLite, REST API Development, Flask, FastAPI, NestJS (Paparan Proyek), SQLAlchemy, Prisma (Paparan Proyek), Desain Database Relasional, Logika Ledger Transaksi, Validasi Saldo, Impor/Ekspor Data, Migrasi Database, Pengujian Otomatis, pytest, Docker, Docker Compose, Git, GitHub, Dasar Linux, AI-Assisted Development, Prompt Design, Task Decomposition, Code Review, Human-in-the-Loop Workflows, Troubleshooting',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Intermediate',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true, demoType: 'keibi'
  };

  var SAMPLE_KEIBI_EN = {
    template: 'ats', fontFamily: 'inter', fontScale: 'compact', accentColor: '#172b45', photo: '',
    name: 'FIRGI AHMAD SURYAMAN', title: 'Software Engineer | Backend Systems & AI-Assisted Development',
    email: 'firgiahmad752@gmail.com', phone: '', location: 'Lampung, Indonesia',
    linkedin: 'linkedin.com/in/firgi-ahmad-suryaman-37a00328b', website: 'www.firgiahmad.web.id | github.com/firgiahmadsuryaman',
    summary: 'Informatics undergraduate at Universitas Teknokrat Indonesia with project-based experience building backend services and data-driven business applications. Hands-on with Python, Flask, FastAPI, relational databases, SQLAlchemy, PostgreSQL/SQLite, REST APIs, Docker, and automated testing. Built transaction-ledger and balance-validation workflows, data-import/export processes, role-based access, and database migrations. Has project exposure to TypeScript-based application ecosystems and uses AI-assisted development to break down tasks, iterate on implementations, and review changes against requirements and tests. Interested in building reliable business systems and AI-native product workflows.',
    experiences: [
      { role: 'Full-Stack Developer — MotoLedger (Independent Project)', company: 'Internal Business Operations Progressive Web App', period: '2026 – Present', location: 'Indonesia', bullets: ['Built a multi-user business PWA with Python, Flask, SQLAlchemy, and PostgreSQL support to manage inventory, purchase capital, operating expenses, cash ledger entries, savings, and business reports.', 'Implemented Owner, Admin, and Viewer access, member invitations, monthly targets, analytics, and role-based workflows.', 'Developed and maintained database migrations and repeatable data-import, export, and restore workflows.', 'Validated backend changes with automated pytest tests (36 passing) and packaged the application with Docker for Linux deployment.'] },
      { role: 'Backend Developer — WealthPilot (Independent Project)', company: 'Personal Finance & Investment Dashboard', period: '2026', location: 'Indonesia', bullets: ['Built a Python, FastAPI, and SQLite application for transaction records, cash-flow tracking, financial goals, and investment monitoring.', 'Implemented transaction-ledger and balance-validation logic, weighted-average cost calculations, and separate tracking for invested principal, market value, and profit/loss.', 'Added CSV export and structured financial views to make records easier to review and reconcile.'] },
      { role: 'Software Development — WisataKu (Project)', company: 'Lampung Tourism Platform · API, Web CMS & Mobile Ecosystem', period: '2026', location: 'Indonesia', bullets: ['Worked with a documented application ecosystem using NestJS, TypeScript, Prisma, and PostgreSQL for the REST API, alongside a Next.js/TypeScript CMS and React Native Expo application.', 'Gained project-based exposure to typed backend routes, relational data models, API-connected interfaces, and content-management workflows.', 'The project documentation describes destination management, reviews, user administration, analytics, and connected client applications.'] },
      { role: 'AI Workflow Developer — Firgi SEO Agent (In Development)', company: 'Personal AI Agent Project', period: '2026 – Present', location: 'Indonesia', bullets: ['Defining workflows for competitor research, SEO audits, content planning, and recurring website-performance reporting.', 'Planning data workflows around Google Search Console and Google Analytics 4; integrations and agent automation remain in development.', 'Designing human approval checkpoints before website or content changes, and using AI-assisted iteration with review and validation rather than accepting generated code uncritically.'] }
    ],
    educations: [
      { school: 'Universitas Teknokrat Indonesia', degree: 'Bachelor of Informatics — In Progress', period: '2023 – Present', location: 'Bandar Lampung, Indonesia', note: '' }
    ],
    certifications: [],
    skills: 'Python, TypeScript (Project Experience), JavaScript, SQL, PostgreSQL, SQLite, REST API Development, Flask, FastAPI, NestJS (Project Exposure), SQLAlchemy, Prisma (Project Exposure), Relational Database Design, Transaction Ledger Logic, Balance Validation, Data Import/Export, Database Migrations, Automated Testing, pytest, Docker, Docker Compose, Git, GitHub, Linux Fundamentals, AI-Assisted Development, Prompt Design, Task Decomposition, Code Review, Human-in-the-Loop Workflows, Troubleshooting',
    languages: 'Indonesian — Native\nEnglish — Intermediate',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true, demoType: 'keibi'
  };

  var SAMPLE_ALIGNERR_ID = clone(SAMPLE_AI_AGENT_ID);
  SAMPLE_ALIGNERR_ID.title = 'Software Engineer | AI Training & Code Evaluation';
  SAMPLE_ALIGNERR_ID.summary = 'Mahasiswa Informatika Universitas Teknokrat Indonesia dengan pengalaman proyek mandiri dalam membangun aplikasi backend dan sistem berbasis data menggunakan Python, Flask, FastAPI, SQL, PostgreSQL, REST API, dan Docker. Mengembangkan aplikasi dengan logika transaksi, validasi data, kontrol akses berbasis peran, migrasi database, serta pengujian otomatis. Memiliki pengalaman menggunakan AI coding tools dalam alur pengembangan, kemudian memeriksa perubahan, menjalankan pengujian, menelusuri bug, dan memvalidasi perilaku aplikasi. Tertarik berkontribusi pada AI training melalui penulisan kode, evaluasi keluaran AI, analisis edge cases, dan penjelasan teknis yang terstruktur.';
  SAMPLE_ALIGNERR_ID.skills = 'Python, JavaScript, TypeScript (Project Experience), SQL, PostgreSQL, SQLite, Flask, FastAPI, REST API Development, SQLAlchemy, Database Design, Database Migrations, Transaction Logic, Data Validation, Role-Based Access Control, Automated Testing, pytest, Debugging, Troubleshooting, Git, GitHub, Docker, AI-Assisted Development, Prompt Design, AI Workflow Design, Computer Vision Fundamentals, OpenCV, MediaPipe';
  SAMPLE_ALIGNERR_ID.languages = 'Bahasa Indonesia — Native\nBahasa Inggris — Basic';
  SAMPLE_ALIGNERR_ID.demoType = 'alignerr';

  var SAMPLE_ALIGNERR_EN = clone(SAMPLE_AI_AGENT_EN);
  SAMPLE_ALIGNERR_EN.title = 'Software Engineer | AI Training & Code Evaluation';
  SAMPLE_ALIGNERR_EN.summary = 'Informatics undergraduate at Universitas Teknokrat Indonesia with independent project experience building backend applications and data-driven systems using Python, Flask, FastAPI, SQL, PostgreSQL, REST APIs, and Docker. Developed applications involving transaction logic, data validation, role-based access control, database migrations, and automated testing. Experienced in using AI coding tools during development, then reviewing changes, running tests, investigating bugs, and validating application behavior. Interested in contributing to AI training through software development, evaluation of AI-generated outputs, edge-case analysis, and structured technical explanations.';
  SAMPLE_ALIGNERR_EN.skills = 'Python, JavaScript, TypeScript (Project Experience), SQL, PostgreSQL, SQLite, Flask, FastAPI, REST API Development, SQLAlchemy, Database Design, Database Migrations, Transaction Logic, Data Validation, Role-Based Access Control, Automated Testing, pytest, Debugging, Troubleshooting, Git, GitHub, Docker, AI-Assisted Development, Prompt Design, AI Workflow Design, Computer Vision Fundamentals, OpenCV, MediaPipe';
  SAMPLE_ALIGNERR_EN.languages = 'Indonesian — Native\nEnglish — Basic';
  SAMPLE_ALIGNERR_EN.demoType = 'alignerr';
  function sampleForLanguage(which, language) {
    var samples = language === 'en'
      ? { graduate: SAMPLE_GRADUATE_EN, professional: SAMPLE_PROFESSIONAL_EN, 'ai-agent': SAMPLE_AI_AGENT_EN, frontend: SAMPLE_FRONTEND_EN, keibi: SAMPLE_KEIBI_EN, alignerr: SAMPLE_ALIGNERR_EN }
      : { graduate: SAMPLE_GRADUATE_ID, professional: SAMPLE_PROFESSIONAL_ID, 'ai-agent': SAMPLE_AI_AGENT_ID, frontend: SAMPLE_FRONTEND_ID, keibi: SAMPLE_KEIBI_ID, alignerr: SAMPLE_ALIGNERR_ID };
    return clone(samples[which] || samples.graduate);
  }

  var UI_LANGUAGE_STORAGE_KEY = 'firgi_cv_ui_language_v1';
  var SHARED_LANGUAGE_STORAGE_KEY = 'firgi-language';
  function storedInterfaceLanguage() {
    return window.location.pathname.startsWith('/en/') ? 'en' : 'id';
  }
  var UI_LANGUAGE = storedInterfaceLanguage();
  try {
    localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
    localStorage.setItem(SHARED_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
  } catch (error) {}
  var cvData = sampleForLanguage(ACTIVE_PROFILE, UI_LANGUAGE);
  var renderData = cvData;
  var renderLanguage = cvData.documentLanguage;
  var UI_TEXT = {
    id: {
      emptyExperience: 'Belum ada pengalaman. Tambahkan proyek kuliah, organisasi, magang, freelance, atau pekerjaan.',
      emptyEducation: 'Belum ada pendidikan yang ditambahkan.',
      emptyCertification: 'Belum ada sertifikasi atau pelatihan.',
      experience: 'Pengalaman', education: 'Pendidikan', certification: 'Sertifikasi',
      remove: 'Hapus', role: 'Peran / posisi / nama proyek', rolePlaceholder: 'Contoh: Anggota tim pengembang aplikasi',
      organization: 'Perusahaan / organisasi / institusi', organizationPlaceholder: 'Nama organisasi atau tempat kegiatan',
      period: 'Periode', location: 'Lokasi', locationPlaceholder: 'Bandar Lampung',
      contribution: 'Kontribusi / pencapaian (satu poin per baris)', contributionPlaceholder: 'Tuliskan kontribusi yang benar-benar Anda lakukan...',
      school: 'Institusi pendidikan', schoolPlaceholder: 'Nama sekolah / universitas', degree: 'Gelar / jurusan / IPK (opsional)',
      degreePlaceholder: 'S1 Informatika, IPK 3.75/4.00', graduation: 'Periode / tahun lulus', city: 'Kota',
      achievement: 'Prestasi atau kegiatan relevan (opsional)', achievementPlaceholder: 'Prestasi akademik, organisasi, atau topik tugas akhir...',
      certificationName: 'Nama sertifikasi / pelatihan', issuer: 'Penerbit', year: 'Tahun',
      inputSame: 'Bahasa input dan bahasa dokumen sudah sama.',
      translateReady: 'Terjemahan siap. Periksa isi CV sebelum mengunduh PDF.',
      translateNeeded: 'Isi CV akan dikirim ke Google Cloud Translation saat Anda meminta terjemahan.',
      noTranslate: 'Tidak perlu diterjemahkan', updateTranslation: 'Perbarui terjemahan', translatePreview: 'Terjemahkan & lihat pratinjau',
      translateSending: 'Mengirim teks yang diperlukan ke Google Cloud Translation. Jangan tutup halaman ini.',
      translating: 'Sedang menerjemahkan…', noText: 'Belum ada teks yang perlu diterjemahkan.',
      translationSuccess: 'Terjemahan siap. Silakan periksa pratinjau CV.',
      languageSame: 'Bahasa CV sudah sesuai. Tidak perlu diterjemahkan.',
      selectTranslateTarget: 'Klik tombol terjemahkan untuk menyiapkan bahasa dokumen.',
      previewPending: 'Pratinjau masih menggunakan bahasa input. Terjemahkan dahulu untuk melihat hasil ',
      document: 'Dokumen: ',
      photoAdded: 'Foto profil berhasil ditambahkan.',
      emptyReset: 'Formulir CV berhasil dikosongkan.',
      loadedSample: 'Contoh CV berhasil dimuat. Silakan ganti dengan data Anda.',
      blankReady: 'CV kosong siap diisi.',
      saveStatus: 'Tersimpan otomatis di perangkat ini',
      storageFull: 'Penyimpanan browser penuh — hapus foto atau ekspor PDF',
      downloadTitle: 'Download CV sebagai PDF',
      translateDownloadTitle: 'Terjemahkan CV sebelum membuat PDF ',
      demoDownloadConfirm: 'Anda masih menggunakan data contoh. Ganti data dengan informasi Anda sendiri sebelum mengunduh? Pilih OK untuk kembali mengedit, atau Cancel untuk tetap mencetak contoh.',
      resetConfirm: 'Kosongkan seluruh data CV yang tersimpan di browser ini? Tindakan ini tidak dapat dibatalkan.',
      blankConfirm: 'Mulai dari CV kosong? Data saat ini akan diganti.',
      photoError: 'Foto tidak dapat diproses.',
      translationRequestError: 'Terjemahan belum dapat diproses.',
      translationIncomplete: 'Hasil terjemahan tidak lengkap. Silakan coba lagi.',
      translateBeforeDownload: 'Terjemahkan dan periksa CV terlebih dahulu sebelum mengunduh PDF.'
    },
    en: {
      emptyExperience: 'No experience added yet. Add academic projects, student organizations, internships, freelance work, or employment.',
      emptyEducation: 'No education has been added yet.',
      emptyCertification: 'No certifications or training have been added yet.',
      experience: 'Experience', education: 'Education', certification: 'Certification',
      remove: 'Remove', role: 'Role / position / project title', rolePlaceholder: 'Example: Application development team member',
      organization: 'Company / organization / institution', organizationPlaceholder: 'Organization or workplace name',
      period: 'Period', location: 'Location', locationPlaceholder: 'Jakarta, Indonesia',
      contribution: 'Contributions / achievements (one bullet per line)', contributionPlaceholder: 'Describe contributions you actually made...',
      school: 'School / university', schoolPlaceholder: 'School or university name', degree: 'Degree / major / GPA (optional)',
      degreePlaceholder: 'B.Sc. in Informatics, GPA 3.75/4.00', graduation: 'Period / graduation year', city: 'City',
      achievement: 'Academic achievements or relevant activities (optional)', achievementPlaceholder: 'Academic awards, student activities, or final-year project...',
      certificationName: 'Certification / training name', issuer: 'Issuer', year: 'Year',
      inputSame: 'Your input and document languages are the same.',
      translateReady: 'Translation is ready. Review your CV before downloading the PDF.',
      translateNeeded: 'CV text will be sent to Google Cloud Translation only when you request a translation.',
      noTranslate: 'Translation not needed', updateTranslation: 'Update translation', translatePreview: 'Translate & preview',
      translateSending: 'Sending the required text to Google Cloud Translation. Please keep this page open.',
      translating: 'Translating…', noText: 'There is no text to translate yet.',
      translationSuccess: 'Translation is ready. Please review your CV preview.',
      languageSame: 'The CV is already in the selected language.',
      selectTranslateTarget: 'Click Translate & preview to prepare the document language.',
      previewPending: 'The preview still uses the input language. Translate it to see the ',
      document: 'Document: ',
      photoAdded: 'Profile photo added.',
      emptyReset: 'The CV form has been cleared.',
      loadedSample: 'Example CV loaded. Replace it with your own details.',
      blankReady: 'Your blank CV is ready.',
      saveStatus: 'Automatically saved on this device',
      storageFull: 'Browser storage is full — remove the photo or export the PDF',
      downloadTitle: 'Download CV as PDF',
      translateDownloadTitle: 'Translate your CV before creating the ',
      demoDownloadConfirm: 'You are still using sample information. Replace it with your own details before downloading? Choose OK to keep editing, or Cancel to print this sample.',
      resetConfirm: 'Clear all CV information saved in this browser? This action cannot be undone.',
      blankConfirm: 'Start with a blank CV? Your current content will be replaced.',
      photoError: 'The photo could not be processed.',
      translationRequestError: 'The translation could not be processed.',
      translationIncomplete: 'The translation result is incomplete. Please try again.',
      translateBeforeDownload: 'Translate and review your CV before downloading the PDF.'
    }
  };

  var STATIC_COPY = [
    { selector: '.site-header nav a[href="/"], .site-header nav a[href="/en/"]', id: 'Portofolio', en: 'Portfolio' },
    { selector: '.site-header nav a[href="/artikel/"], .site-header nav a[href="/en/articles/"]', id: 'Artikel & Panduan', en: 'Articles & Guides' },
    { selector: '.site-header nav a[href="/panduan/contoh-cv-mahasiswa-informatika/"], .site-header nav a[href="/en/guides/informatics-student-cv/"]', id: 'Panduan CV', en: 'CV Guide' },
    { selector: '.site-header nav a[href="#cara-pakai"]', id: 'Cara Pakai', en: 'How It Works' },
    { selector: '.header-link', id: 'Mulai Buat CV <span aria-hidden="true">↗</span>', en: 'Start Building <span aria-hidden="true">↗</span>', html: true },
    { selector: '.intro-copy > .eyebrow', id: 'ALAT GRATIS UNTUK UMUM · TANPA LOGIN', en: 'FREE COMMUNITY TOOL · NO SIGN-UP REQUIRED' },
    { selector: '.intro h1', id: 'Buat CV profesional.<br><span>Tanpa biaya.</span>', en: 'Build a professional CV.<br><span>Completely free.</span>', html: true },
    { selector: '.intro-lead', id: 'Buat CV yang rapi untuk melamar kerja, magang, beasiswa, atau peluang profesional berikutnya. Isi data, pilih desain, periksa pratinjau A4, lalu simpan sebagai PDF.', en: 'Create a clear CV for job applications, internships, scholarships, or your next professional opportunity. Enter your details, choose a design, review the A4 preview, and save your document as a PDF.' },
    { selector: '.intro-aside > p', id: 'LANGKAH BARU<br>DIMULAI DARI CV.', en: 'YOUR NEXT CHAPTER<br>STARTS ON PAPER.', html: true },
    { selector: '.intro-aside .aside-caption', id: 'DIRANCANG UNTUK MAHASISWA<br>LULUSAN BARU & PROFESIONAL', en: 'DESIGNED FOR STUDENTS<br>FRESH GRADUATES & PROFESSIONALS', html: true },
    { selector: '.intro-points span:nth-child(1)', id: '<i>✓</i> Gratis tanpa registrasi', en: '<i>✓</i> Free to use — no sign-up', html: true },
    { selector: '.intro-points span:nth-child(2)', id: '<i>✓</i> Contoh CV siap edit', en: '<i>✓</i> Ready-to-edit CV examples', html: true },
    { selector: '.intro-points span:nth-child(3)', id: '<i>✓</i> 4 template CV profesional', en: '<i>✓</i> 4 professional CV templates', html: true },
    { selector: '.intro-points span:nth-child(4)', id: '<i>✓</i> Bahasa Indonesia & English', en: '<i>✓</i> Indonesian & English', html: true },
    { selector: '.intro-points span:nth-child(5)', id: '<i>✓</i> Download PDF ukuran A4', en: '<i>✓</i> A4 PDF download', html: true },
    { selector: '.builder-subtitle', id: 'Perubahan akan langsung terlihat pada pratinjau dokumen.', en: 'Your changes appear instantly in the document preview.' },
    { selector: '#reset-button', id: 'Reset', en: 'Reset' },
    { selector: '#download-button', id: '<span aria-hidden="true">↓</span> Download PDF', en: '<span aria-hidden="true">↓</span> Download PDF', html: true },
    { selector: '.privacy-note p', id: '<strong>Privasi data:</strong> CV dan foto disimpan di browser perangkat Anda. Website tidak menyimpan CV di server. Saat Anda meminta terjemahan, hanya teks CV yang diperlukan dikirim melalui endpoint aman ke Google Cloud Translation untuk diproses sesuai ketentuan layanan Google. Anda tetap dapat membuat CV tanpa menerjemahkan. Hindari memakai perangkat publik.', en: '<strong>Privacy:</strong> Your CV and photo are stored in this browser. This website does not store CVs on its server. When you request a translation, only the required CV text is sent through a secure endpoint to Google Cloud Translation. You can use the builder without translating. Avoid saving personal data on public devices.', html: true },
    { selector: '.sample-copy .panel-kicker', id: 'BELUM PERNAH MEMBUAT CV?', en: 'NEW TO CV WRITING?' },
    { selector: '.sample-copy strong', id: 'Mulai dari contoh yang sudah terisi.', en: 'Start with a completed example.' },
    { selector: '.sample-copy small', id: 'Pelajari susunan CV, lalu ganti teksnya dengan informasi Anda sendiri.', en: 'Learn the structure, then replace the sample details with your own information.' },
    { selector: '[data-sample="graduate"]', id: 'Contoh Fresh Graduate', en: 'Fresh Graduate Example' },
    { selector: '[data-sample="professional"]', id: 'Contoh Profesional', en: 'Professional Example' },
    { selector: '#blank-cv-button', id: 'Mulai CV kosong', en: 'Start with a Blank CV' },
    { selector: '#demo-notice', id: '<strong>Anda sedang melihat data contoh.</strong> Ganti nama, kontak, pengalaman, dan seluruh detail dengan informasi yang benar sebelum menggunakan CV ini.', en: '<strong>You are viewing sample information.</strong> Replace the name, contact details, experience, and all sample content with your own accurate information before using this CV.', html: true },
    { selector: '.template-panel .panel-kicker', id: '01 / PILIH DESAIN', en: '01 / CHOOSE A DESIGN' },
    { selector: '.template-panel h3', id: 'Template CV', en: 'CV Templates' },
    { selector: '[data-template="ats"] small', id: 'Satu kolom, sederhana', en: 'Simple single-column' },
    { selector: '[data-template="modern"] small', id: 'Sidebar dan foto', en: 'Sidebar and photo' },
    { selector: '[data-template="executive"] small', id: 'Header beraksen', en: 'Accent header' },
    { selector: '[data-template="swiss"] small', id: 'Editorial minimalis', en: 'Minimal editorial' },
    { selector: '.editor-tabs [data-tab="profile"]', id: 'Profil', en: 'Profile' },
    { selector: '.editor-tabs [data-tab="experience"]', id: 'Pengalaman', en: 'Experience' },
    { selector: '.editor-tabs [data-tab="education"]', id: 'Pendidikan', en: 'Education' },
    { selector: '.editor-tabs [data-tab="skills"]', id: 'Keahlian', en: 'Skills' },
    { selector: '.editor-tabs [data-tab="design"]', id: 'Desain', en: 'Design' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(1) .section-title-row .panel-kicker', id: 'INFORMASI PRIBADI', en: 'PERSONAL INFORMATION' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(1) h3', id: 'Identitas & Kontak', en: 'Personal Details & Contact' },
    { selector: '.form-panel[data-panel="profile"] .optional-label', id: 'Foto opsional', en: 'Photo optional' },
    { selector: '.photo-controls strong', id: 'Foto profil', en: 'Profile photo' },
    { selector: '.photo-controls small', id: 'Digunakan pada template Modern Sidebar dan Executive.', en: 'Used in Modern Sidebar and Executive templates.' },
    { selector: '#photo-pick-label', id: 'Pilih foto', en: 'Choose photo' },
    { selector: '#remove-photo', id: 'Hapus foto', en: 'Remove photo' },
    { selector: '.language-panel h3', id: 'Bahasa input & bahasa PDF', en: 'Input Language & PDF Language' },
    { selector: '.language-panel .section-description', id: 'Anda dapat mengisi CV dalam Bahasa Indonesia lalu menyiapkan versi English, atau sebaliknya.', en: 'Write your CV in Indonesian or English, then prepare the document in either language.' },
    { selector: '#input-language-label', id: 'Bahasa yang digunakan untuk mengisi CV', en: 'Language used to fill in the CV' },
    { selector: '#document-language-label', id: 'Bahasa dokumen yang akan diunduh', en: 'Language of the PDF document' },
    { selector: '.translation-disclaimer', id: 'Nama orang, email, nomor telepon, kota/lokasi, nama perusahaan atau institusi, serta tautan dipertahankan. Periksa kembali hasil terjemahan karena istilah pekerjaan dan konteks profesional mungkin perlu disunting.', en: 'Personal names, email addresses, phone numbers, locations, company or institution names, and links are preserved. Review every translation because job titles and professional context may need editing.' },
    { selector: '#translation-review summary', id: 'Periksa dan edit hasil terjemahan sebelum mengunduh', en: 'Review and edit translated content before downloading' },
    { selector: '#translation-review > p.translation-disclaimer', id: 'Perubahan di bagian ini hanya mengubah versi dokumen terjemahan. Teks asli yang Anda isi tetap tersimpan terpisah.', en: 'Edits here apply only to the translated document. Your original input text remains stored separately.' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(2) .panel-kicker', id: 'RINGKASAN PROFIL', en: 'PROFILE SUMMARY' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(2) h3', id: 'Ringkasan Profesional', en: 'Professional Summary' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(2) .optional-label', id: 'Disarankan 2–4 kalimat', en: 'Recommended: 2–4 sentences' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(2) label span', id: 'Ceritakan keahlian, fokus, dan nilai yang Anda tawarkan', en: 'Describe your skills, focus, and professional value' },
    { selector: '.form-panel[data-panel="profile"] .form-section:nth-child(2) .field-help', id: 'Tulis informasi yang benar dan relevan dengan posisi yang dilamar. Hindari klaim atau angka yang tidak dapat dibuktikan.', en: 'Use accurate information that is relevant to the role. Avoid claims or metrics you cannot support.' },
    { selector: '.form-panel[data-panel="experience"] .panel-kicker', id: 'PEKERJAAN & PROYEK', en: 'WORK & PROJECTS' },
    { selector: '.form-panel[data-panel="experience"] h3', id: 'Pengalaman & Proyek', en: 'Experience & Projects' },
    { selector: '.form-panel[data-panel="experience"] .section-description', id: 'Belum pernah bekerja? Masukkan magang, organisasi, kepanitiaan, freelance, atau proyek kuliah.', en: 'No formal work experience yet? Add internships, organizations, volunteering, freelance work, or academic projects.' },
    { selector: '.form-panel[data-panel="experience"] [data-add]', id: '+ Tambah', en: '+ Add' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(1) .panel-kicker', id: 'PENDIDIKAN', en: 'EDUCATION' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(1) h3', id: 'Riwayat Pendidikan', en: 'Education' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(1) [data-add]', id: '+ Tambah', en: '+ Add' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(2) .panel-kicker', id: 'SERTIFIKASI', en: 'CERTIFICATIONS' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(2) h3', id: 'Sertifikasi & Pelatihan', en: 'Certifications & Training' },
    { selector: '.form-panel[data-panel="education"] .form-section:nth-child(2) [data-add]', id: '+ Tambah', en: '+ Add' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(1) .panel-kicker', id: 'KOMPETENSI UTAMA', en: 'CORE COMPETENCIES' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(1) h3', id: 'Keahlian', en: 'Skills' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(1) label span', id: 'Keahlian utama (pisahkan dengan koma)', en: 'Key skills (separate each skill with a comma)' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(1) .field-help', id: 'Cantumkan hard skills dan soft skills yang relevan dengan posisi yang dilamar.', en: 'Include hard and soft skills relevant to the role you are applying for.' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(2) .panel-kicker', id: 'BAHASA', en: 'LANGUAGES' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(2) h3', id: 'Kemampuan Bahasa', en: 'Languages' },
    { selector: '.form-panel[data-panel="skills"] .form-section:nth-child(2) label span', id: 'Satu bahasa per baris', en: 'One language per line' },
    { selector: '.form-panel[data-panel="design"] .panel-kicker', id: 'GAYA DOKUMEN', en: 'DOCUMENT STYLE' },
    { selector: '.form-panel[data-panel="design"] h3', id: 'Tipografi & Tampilan', en: 'Typography & Appearance' },
    { selector: '.form-panel[data-panel="design"] label:nth-of-type(1) span', id: 'Jenis font', en: 'Font family' },
    { selector: '.form-panel[data-panel="design"] label:nth-of-type(2) span', id: 'Kerapatan teks', en: 'Text density' },
    { selector: '.form-panel[data-panel="design"] label:nth-of-type(1) option[value="inter"]', id: 'Inter — Modern', en: 'Inter — Modern' },
    { selector: '.form-panel[data-panel="design"] label:nth-of-type(1) option[value="georgia"]', id: 'Georgia — Serif', en: 'Georgia — Serif' },
    { selector: '.form-panel[data-panel="design"] label:nth-of-type(1) option[value="manrope"]', id: 'Manrope — Geometric', en: 'Manrope — Geometric' },
    { selector: '.form-panel[data-panel="design"] option[value="compact"]', id: 'Padat — 92%', en: 'Compact — 92%' },
    { selector: '.form-panel[data-panel="design"] option[value="standard"]', id: 'Standar — 100%', en: 'Standard — 100%' },
    { selector: '.form-panel[data-panel="design"] option[value="comfortable"]', id: 'Lega — 106%', en: 'Comfortable — 106%' },
    { selector: '.form-panel[data-panel="design"] div.field > span', id: 'Warna aksen', en: 'Accent color' },
    { selector: '.form-panel[data-panel="design"] .form-section:nth-child(2) h3', id: 'Tips singkat', en: 'Quick Tips' },
    { selector: '.tip-list li:nth-child(1)', id: 'Gunakan template ATS Classic untuk struktur yang lebih sederhana.', en: 'Use the ATS Classic template for a simpler document structure.' },
    { selector: '.tip-list li:nth-child(2)', id: 'Sesuaikan isi CV dengan posisi dan kata kunci lowongan.', en: 'Tailor your CV to the role and keywords in the job description.' },
    { selector: '.tip-list li:nth-child(3)', id: 'Utamakan hasil atau kontribusi yang benar-benar pernah dilakukan.', en: 'Prioritize results and contributions you can honestly describe.' },
    { selector: '.tip-list li:nth-child(4)', id: 'Periksa ejaan, nomor telepon, dan alamat email sebelum mengirim.', en: 'Check spelling, phone numbers, and email addresses before submitting.' },
    { selector: '.preview-toolbar .panel-kicker', id: 'PRATINJAU DOKUMEN', en: 'LIVE DOCUMENT' },
    { selector: '.preview-toolbar strong', id: 'Pratinjau A4', en: 'A4 Preview' },
    { selector: '.preview-toolbar small:last-child', id: '210 × 297 mm · Tampilan estimasi', en: '210 × 297 mm · Estimated preview' },
    { selector: '.preview-footer span:first-child', id: '<i></i> Pratinjau diperbarui otomatis', en: '<i></i> Preview updates automatically', html: true },
    { selector: '.preview-footer span:last-child', id: 'PDF dibuat melalui browser Anda', en: 'PDF is generated in your browser' },
    { selector: '#mobile-preview-button', id: 'Pratinjau A4', en: 'A4 Preview' },
    { selector: '#cara-pakai .guide-heading .eyebrow', id: 'ALUR SEDERHANA / 02', en: 'A SIMPLE WORKFLOW / 02' },
    { selector: '#cara-pakai .guide-heading h2', id: 'Cara membuat CV<br><span>yang lebih terarah.</span>', en: 'How to create a CV<br><span>that tells your story.</span>', html: true },
    { selector: '#cara-pakai .guide-heading p:last-child', id: 'CV yang baik bukan sekadar desain yang menarik. Isi yang jelas, relevan, dan jujur membantu recruiter memahami kualifikasi Anda.', en: 'A strong CV is more than an attractive design. Clear, relevant, and honest information helps recruiters understand your qualifications.' },
    { selector: '.guide-steps article:nth-child(1) h3', id: 'Pilih contoh atau lengkapi profil', en: 'Start with an example' },
    { selector: '.guide-steps article:nth-child(1) p', id: 'Mulai dari contoh CV fresh graduate atau profesional agar Anda memahami susunan dan informasi yang perlu dicantumkan.', en: 'Choose a fresh graduate or professional CV example to understand the structure and information you may want to include.' },
    { selector: '.guide-steps article:nth-child(2) h3', id: 'Tunjukkan bukti', en: 'Show your evidence' },
    { selector: '.guide-steps article:nth-child(2) p', id: 'Masukkan pengalaman kerja, magang, organisasi, proyek, pendidikan, dan sertifikasi yang relevan.', en: 'Add relevant work experience, internships, organizations, projects, education, and certifications.' },
    { selector: '.guide-steps article:nth-child(3) h3', id: 'Sesuaikan desain', en: 'Choose a layout' },
    { selector: '.guide-steps article:nth-child(3) p', id: 'Pilih template yang sesuai. Untuk sistem ATS, mulai dari tata letak satu kolom yang lebih sederhana.', en: 'Select a template that fits your needs. For ATS use, start with a simpler single-column layout.' },
    { selector: '.guide-steps article:nth-child(4) h3', id: 'Periksa & simpan', en: 'Review & save' },
    { selector: '.guide-steps article:nth-child(4) p', id: 'Periksa ulang konten, lalu pilih Download PDF dan simpan hasilnya di perangkat Anda.', en: 'Review your content, select Download PDF, and save the file to your device.' },
    { selector: '.sample-seo-content article:nth-child(1) h3', id: 'Contoh CV fresh graduate tanpa pengalaman kerja', en: 'Fresh graduate CV example with no formal work experience' },
    { selector: '.sample-seo-content article:nth-child(1) p', id: 'Mahasiswa dan lulusan baru tidak harus mengosongkan bagian pengalaman. Gunakan proyek kuliah, tugas akhir, magang, organisasi, kepanitiaan, kegiatan sukarela, atau freelance yang benar-benar pernah dilakukan. Tuliskan peran, periode, alat yang digunakan, kontribusi, dan hasilnya dengan jelas.', en: 'Students and recent graduates do not need to leave the experience section empty. Include academic projects, a final-year project, internships, student organizations, volunteering, or freelance work you have actually done. Explain your role, dates, tools, contribution, and results clearly.' },
    { selector: '.sample-seo-content article:nth-child(2) h3', id: 'Contoh CV profesional berpengalaman', en: 'Experienced professional CV example' },
    { selector: '.sample-seo-content article:nth-child(2) p', id: 'Untuk kandidat berpengalaman, utamakan pengalaman kerja terbaru, tanggung jawab utama, pencapaian yang dapat dibuktikan, sertifikasi, dan keahlian yang sesuai dengan lowongan. Gunakan angka hanya ketika datanya benar dan dapat dijelaskan saat wawancara.', en: 'For experienced candidates, prioritize recent roles, key responsibilities, verifiable achievements, certifications, and skills related to the vacancy. Include metrics only when the figures are accurate and can be explained in an interview.' },
    { selector: '.sample-seo-content article:nth-child(3) h3', id: 'Contoh CV ATS dan template CV sederhana', en: 'ATS resume example and simple CV template' },
    { selector: '.sample-seo-content article:nth-child(3) p', id: 'Template ATS Classic menggunakan satu kolom dan struktur bagian yang jelas. Tata letak sederhana dapat membantu sistem rekrutmen membaca informasi, tetapi tidak ada desain CV yang menjamin lolos semua ATS. Ikuti format yang diminta perusahaan.', en: 'The ATS Classic template uses one column and clearly labeled sections. A simple layout can help recruitment systems parse information, but no CV design guarantees success in every ATS. Follow the file-format instructions in the job posting.' },
    { selector: '.sample-seo-content article:nth-child(4) h3', id: 'CV Bahasa Indonesia dan English dalam satu proses', en: 'Build a CV in Indonesian and export it in English' },
    { selector: '.sample-seo-content article:nth-child(4) p', id: 'Isi data menggunakan bahasa yang paling nyaman. Pilih bahasa dokumen yang diinginkan, jalankan penerjemahan, periksa setiap kalimat, lalu unduh versi PDF. Nama, alamat email, nomor telepon, nama lembaga, dan URL tidak diterjemahkan secara otomatis.', en: 'Fill in your details in the language you are most comfortable with. Choose the output language, run translation, review each sentence, and download the PDF. Personal names, email addresses, phone numbers, organization names, and URLs are not automatically translated.' },
    { selector: '.ats-note', id: '<strong>Catatan tentang ATS:</strong> ATS adalah sistem yang digunakan perusahaan untuk membantu mengelola lamaran. Tidak ada desain yang menjamin CV pasti lolos semua sistem ATS. Template ATS Classic dibuat dengan tata letak satu kolom dan struktur teks sederhana, tetapi selalu ikuti instruksi dokumen dari perusahaan yang Anda lamar.', en: '<strong>ATS note:</strong> Applicant Tracking Systems help employers manage job applications. No design guarantees that a CV will pass every ATS. ATS Classic uses a single-column layout and clear text structure, but always follow the document instructions in the employer’s job posting.', html: true },
    { selector: '#faq .faq-heading .eyebrow', id: 'PUSAT BANTUAN / 03', en: 'HELP CENTER / 03' },
    { selector: '#faq .faq-heading h2', id: 'Pertanyaan yang<br><span>sering diajukan.</span>', en: 'Frequently asked<br><span>questions.</span>', html: true },
    { selector: '.faq-list details:nth-child(1) summary', id: 'Apakah pembuat CV ini benar-benar gratis?', en: 'Is this CV builder really free?' },
    { selector: '.faq-list details:nth-child(1) p', id: 'Ya. Fitur ini dapat digunakan tanpa biaya dan tanpa membuat akun. Anda dapat mengisi data, mengganti template, melihat pratinjau, dan menyimpan dokumen sebagai PDF.', en: 'Yes. You can use the builder without paying or creating an account. Fill in your details, choose a template, preview the document, and save it as a PDF.' },
    { selector: '.faq-list details:nth-child(2) summary', id: 'Apakah data CV saya disimpan di server?', en: 'Is my CV data stored on a server?' },
    { selector: '.faq-list details:nth-child(2) p', id: 'CV disimpan di browser pada perangkat Anda dan tidak disimpan oleh website. Ketika meminta konversi bahasa, teks yang perlu diterjemahkan dikirim melalui endpoint website ke Google Cloud Translation. Periksa ketentuan privasi Google dan jangan kirim informasi sensitif yang tidak diperlukan.', en: 'Your CV is saved in your browser and is not stored by this website. When you request a language conversion, the text that needs translation is sent through the website endpoint to Google Cloud Translation. Review Google’s privacy terms and avoid submitting sensitive information that is not needed.' },
    { selector: '.faq-list details:nth-child(3) summary', id: 'Apakah tersedia contoh CV untuk fresh graduate dan mahasiswa?', en: 'Are there CV examples for students and fresh graduates?' },
    { selector: '.faq-list details:nth-child(3) p', id: 'Ya. Anda dapat memuat contoh CV fresh graduate atau contoh CV profesional yang sudah terisi. Gunakan contoh untuk memahami struktur CV, lalu ganti data demonstrasi dengan informasi milik Anda. Anda juga dapat mulai dari CV kosong.', en: 'Yes. Load a completed fresh graduate or professional CV example to understand the structure, then replace the demonstration details with your own information. You can also start with a blank CV.' },
    { selector: '.faq-list details:nth-child(4) summary', id: 'Bisakah saya mengisi CV Bahasa Indonesia lalu mengunduhnya dalam English?', en: 'Can I fill in my CV in Indonesian and download it in English?' },
    { selector: '.faq-list details:nth-child(4) p', id: 'Bisa. Pilih Bahasa Indonesia pada Bahasa Input dan English pada Bahasa Dokumen. Klik Terjemahkan & lihat pratinjau, periksa isi yang sudah diterjemahkan, lalu unduh PDF. Terjemahan mesin tetap perlu diperiksa sebelum CV dikirim.', en: 'Yes. Select Indonesian as the input language and English as the document language. Click Translate & preview, review the translated content, then download the PDF. Machine translations should always be checked before submitting your CV.' },
    { selector: '.faq-list details:nth-child(5) summary', id: 'Apakah bisa membuat CV untuk fresh graduate tanpa pengalaman kerja?', en: 'Can I create a CV as a fresh graduate with no work experience?' },
    { selector: '.faq-list details:nth-child(5) p', id: 'Bisa. Pada bagian Pengalaman, Anda dapat mengisi proyek kuliah, organisasi, kepanitiaan, magang, kegiatan sukarela, freelance, atau pengalaman relevan lainnya. Jangan mencantumkan pekerjaan atau pencapaian yang tidak pernah dilakukan.', en: 'Yes. Use the Experience section for academic projects, student organizations, event committees, internships, volunteering, freelance work, or other relevant activities. Do not list work or achievements you have not actually completed.' },
    { selector: '.faq-list details:nth-child(6) summary', id: 'Bagaimana cara download CV dalam format PDF?', en: 'How do I download my CV as a PDF?' },
    { selector: '.faq-list details:nth-child(6) p', id: 'Klik Download PDF, tunggu dialog cetak browser terbuka, pilih Save as PDF, pilih ukuran kertas A4 bila tersedia, lalu simpan file. Pada beberapa browser, aktifkan Background graphics agar warna desain ikut tercetak.', en: 'Click Download PDF, wait for the browser print dialog, choose Save as PDF, select A4 paper if available, then save the file. In some browsers, enable Background graphics to include the template colors.' },
    { selector: '.faq-list details:nth-child(7) summary', id: 'Apakah CV ini pasti lolos ATS?', en: 'Will this CV definitely pass ATS?' },
    { selector: '.faq-list details:nth-child(7) p', id: 'Tidak ada template yang bisa menjamin lolos semua ATS. ATS Classic menggunakan satu kolom dan struktur sederhana yang umumnya lebih mudah dibaca mesin dibanding tata letak kompleks, tetapi kompatibilitas akhir bergantung pada sistem rekrutmen dan file yang dihasilkan.', en: 'No template can guarantee that a CV will pass every ATS. ATS Classic uses one column and a simple structure that is generally easier for parsing systems to read than complex layouts, but compatibility depends on the employer’s system and the exported file.' },
    { selector: '.faq-list details:nth-child(8) summary', id: 'Apakah saya harus mengisi semua bagian?', en: 'Do I need to fill in every section?' },
    { selector: '.faq-list details:nth-child(8) p', id: 'Tidak. Isi bagian yang relevan dengan pengalaman dan tujuan Anda. Bagian yang tidak digunakan dapat dibiarkan kosong dan tidak akan ditampilkan pada CV.', en: 'No. Complete the sections relevant to your experience and goals. Unused sections can be left blank and will not appear in the CV.' },
    { selector: '.faq-list details:nth-child(9) summary', id: 'Apakah hasil terjemahan bisa langsung dikirim ke perusahaan?', en: 'Can I send the translated CV to an employer right away?' },
    { selector: '.faq-list details:nth-child(9) p', id: 'Periksa dahulu ejaan, istilah profesi, nama sertifikasi, dan konteks pencapaian. Terjemahan otomatis membantu membuat draf bilingual, tetapi Anda tetap bertanggung jawab memastikan isi CV akurat dan profesional.', en: 'Review spelling, job titles, certification names, and achievement context first. Automatic translation helps create a bilingual draft, but you are responsible for ensuring the CV is accurate and professional.' },
    { selector: '.site-footer > p', id: 'Pembuat CV Gratis · Membantu lebih banyak orang mempersiapkan peluang berikutnya.', en: 'Free CV Builder · Helping more people prepare for their next opportunity.' },
    { selector: '.site-footer > div a[href="/"], .site-footer > div a[href="/en/"]', id: 'Portofolio', en: 'Portfolio' },
    { selector: '.site-footer > div a[href="/artikel/"], .site-footer > div a[href="/en/articles/"]', id: 'Artikel & Panduan', en: 'Articles & Guides' }
  ];

  function applyStaticCopy() {
    STATIC_COPY.forEach(function (item) {
      var element = document.querySelector(item.selector);
      if (!element) return;
      var value = item[UI_LANGUAGE];
      if (item.html) element.innerHTML = value;
      else element.textContent = value;
    });

    var labels = {
      name: ['Nama lengkap', 'Full name', 'Contoh: Nama Lengkap Anda', 'Example: Your Full Name'],
      title: ['Posisi yang dituju / profesi', 'Target role / profession', 'Contoh: Junior Software Engineer', 'Example: Junior Software Engineer'],
      email: ['Email', 'Email', 'nama@email.com', 'name@email.com'],
      phone: ['Nomor telepon / WhatsApp', 'Phone / WhatsApp number', '+62 812 3456 7890', '+62 812 3456 7890'],
      location: ['Kota domisili', 'City / location', 'Bandar Lampung', 'City / location'],
      linkedin: ['LinkedIn', 'LinkedIn', 'linkedin.com/in/username', 'linkedin.com/in/username'],
      website: ['Portfolio / GitHub / Website', 'Portfolio / GitHub / Website', 'github.com/username atau website.com', 'github.com/username or website.com'],
      summary: ['Ceritakan keahlian, fokus, dan nilai yang Anda tawarkan', 'Describe your skills, focus, and professional value', 'Saya adalah mahasiswa / profesional yang memiliki minat pada ... Memiliki pengalaman dalam ... dan terbiasa menggunakan ...', 'I am a student / professional interested in ... I have experience with ... and I am comfortable using ...'],
      skills: ['Keahlian utama (pisahkan dengan koma)', 'Key skills (separate each skill with a comma)', 'Microsoft Excel, Komunikasi, Python, Project Management', 'Microsoft Excel, Communication, Python, Project Management'],
      languages: ['Satu bahasa per baris', 'One language per line', 'Bahasa Indonesia — Native\\nBahasa Inggris — Intermediate', 'Indonesian — Native\\nEnglish — Intermediate']
    };
    Object.keys(labels).forEach(function (key) {
      var field = document.querySelector('[data-field="' + key + '"]');
      if (!field) return;
      var label = field.closest('label');
      var labelText = label && label.querySelector('span');
      if (labelText) labelText.textContent = labels[key][UI_LANGUAGE === 'en' ? 1 : 0];
      field.placeholder = labels[key][UI_LANGUAGE === 'en' ? 3 : 2];
    });

    ['input-language', 'document-language'].forEach(function (id) {
      var select = document.getElementById(id);
      if (!select || !select.options.length) return;
      select.options[0].textContent = UI_LANGUAGE === 'en' ? 'Indonesian' : 'Bahasa Indonesia';
      select.options[1].textContent = 'English';
    });

    document.querySelectorAll('[data-ui-language]').forEach(function (button) {
      var selected = button.getAttribute('data-ui-language') === UI_LANGUAGE;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    var isEnglish = UI_LANGUAGE === 'en';
    var ariaLabels = [
      ['.site-header nav', 'Navigasi utama', 'Main navigation'],
      ['.language-switch', 'Pilih bahasa halaman', 'Choose page language'],
      ['#cv-builder', 'CV builder', 'CV builder'],
      ['#editor-pane', 'Formulir CV', 'CV editor form'],
      ['.editor-tabs', 'Bagian formulir CV', 'CV editor sections'],
      ['#preview-pane', 'Pratinjau CV', 'CV preview'],
      ['#cv-paper', 'Dokumen CV', 'CV document'],
      ['.mobile-preview-switch', 'Pilih tampilan', 'Choose a view']
    ];
    ariaLabels.forEach(function (item) {
      var element = document.querySelector(item[0]);
      if (element) element.setAttribute('aria-label', isEnglish ? item[2] : item[1]);
    });
    var brandLink = document.querySelector('.site-header .brand');
    if (brandLink) brandLink.setAttribute('aria-label', isEnglish ? 'Back to Firgi Ahmad’s portfolio' : 'Kembali ke portofolio Firgi Ahmad');

    var isEnglish = UI_LANGUAGE === 'en';
    document.documentElement.lang = UI_LANGUAGE;
    document.title = isEnglish
      ? 'Free CV Builder — ATS Templates & A4 PDF'
      : 'Buat CV Gratis Online — CV ATS & PDF A4 | Firgi Ahmad';
    var metadata = {
      'meta[name="description"]': isEnglish
        ? 'Create a CV with free ATS templates, graduate examples, bilingual editing, A4 preview, and PDF export. No account needed.'
        : 'Buat CV online gratis dengan 4 template ATS, contoh fresh graduate, editor Indonesia & English, pratinjau A4, dan ekspor PDF.',
      'meta[property="og:title"]': isEnglish
        ? 'Free Online CV Builder — ATS Resume Templates & A4 PDF | Firgi Ahmad'
        : 'Buat CV Gratis Online — Template ATS & PDF A4 | Firgi Ahmad',
      'meta[property="og:description"]': isEnglish
        ? 'Start with an editable graduate or professional CV example. Choose a template, select Indonesian or English, preview A4, and download your PDF for free.'
        : 'Mulai dari contoh CV fresh graduate atau profesional. Pilih template, gunakan Bahasa Indonesia atau English, lihat pratinjau A4, dan download PDF gratis.',
      'meta[name="twitter:title"]': isEnglish
        ? 'Free Online CV Builder — ATS Resume & A4 PDF'
        : 'Buat CV Gratis Online — CV ATS & PDF A4',
      'meta[name="twitter:description"]': isEnglish
        ? 'Editable CV examples, four professional templates, Indonesian and English options, A4 preview, and free PDF export.'
        : 'Contoh CV siap edit, 4 template profesional, pilihan Bahasa Indonesia dan English, pratinjau A4, dan download PDF gratis.'
    };
    Object.keys(metadata).forEach(function (selector) {
      var meta = document.querySelector(selector);
      if (meta) meta.setAttribute('content', metadata[selector]);
    });
    var locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute('content', isEnglish ? 'en_US' : 'id_ID');
  }

  function setInterfaceLanguage(language) {
    var nextLanguage = language === 'en' ? 'en' : 'id';
    if (nextLanguage !== UI_LANGUAGE) {
      try {
        saveData();
        localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, nextLanguage);
        localStorage.setItem(SHARED_LANGUAGE_STORAGE_KEY, nextLanguage);
      } catch (error) {}
      window.location.assign(nextLanguage === 'en' ? '/en/free-cv-builder/' : '/buat-cv-gratis/');
      return;
    }
    if (nextLanguage === UI_LANGUAGE) {
      try {
        localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
        localStorage.setItem(SHARED_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
      } catch (error) {}
      applyStaticCopy();
      return;
    }

    var preserveDesign = {
      template: cvData.template,
      fontFamily: cvData.fontFamily,
      fontScale: cvData.fontScale,
      accentColor: cvData.accentColor,
      photo: cvData.photo
    };
    UI_LANGUAGE = nextLanguage;
    try {
      localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
      localStorage.setItem(SHARED_LANGUAGE_STORAGE_KEY, UI_LANGUAGE);
    } catch (error) {}

    if (cvData.demoMode) {
      var sampleType = cvData.demoType ||
        (/^ANDIKA/i.test(String(cvData.name || '')) ? 'professional' : 'graduate');
      cvData = sampleForLanguage(sampleType, UI_LANGUAGE);
      cvData.demoType = sampleType;
      cvData.template = preserveDesign.template;
      cvData.fontFamily = preserveDesign.fontFamily;
      cvData.fontScale = preserveDesign.fontScale;
      cvData.accentColor = preserveDesign.accentColor;
      cvData.photo = preserveDesign.photo;
    }

    applyStaticCopy();
    saveData();
    renderAll();
    updateDemoNotice();
    if (cvData.demoMode) fitZoom();
  }

  function uiText(key) { return UI_TEXT[UI_LANGUAGE][key] || UI_TEXT.id[key] || key; }

  // The page URL is the source of truth for the interface language.

  var zoom = 0.78;
  var toastTimer = null;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
  function safeAccent(value) {
    return /^#[0-9a-f]{6}$/i.test(value || '') ? value : '#172b45';
  }
  function cleanList(value) {
    return String(value || '').split('\n').map(function (line) {
      return line.replace(/^[\s•\-*]+/, '').trim();
    }).filter(Boolean);
  }
  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
      var status = document.getElementById('save-status');
      if (status) status.textContent = uiText('saveStatus');
    } catch (error) {
      var statusEl = document.getElementById('save-status');
      if (statusEl) statusEl.textContent = uiText('storageFull');
      console.warn('CV local storage could not be saved:', error);
    }
  }
  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        cvData = sampleForLanguage(ACTIVE_PROFILE, UI_LANGUAGE);
        cvData.demoType = ACTIVE_PROFILE;
        return;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return;
      cvData = Object.assign(clone(DEFAULT_DATA), parsed);
      if (!Array.isArray(cvData.experiences)) cvData.experiences = [];
      if (!Array.isArray(cvData.educations)) cvData.educations = [];
      if (!Array.isArray(cvData.certifications)) cvData.certifications = [];
      if (['ats','modern','executive','swiss'].indexOf(cvData.template) === -1) cvData.template = 'ats';
      if (['inter','georgia','manrope'].indexOf(cvData.fontFamily) === -1) cvData.fontFamily = 'inter';
      if (['compact','standard','comfortable'].indexOf(cvData.fontScale) === -1) cvData.fontScale = 'standard';
      cvData.accentColor = safeAccent(cvData.accentColor);
      cvData.inputLanguage = cvData.inputLanguage === 'en' ? 'en' : 'id';
      cvData.documentLanguage = cvData.documentLanguage === 'en' ? 'en' : 'id';
      if (!cvData.translatedFields || typeof cvData.translatedFields !== 'object') cvData.translatedFields = {};
      if (typeof cvData.translatedSignature !== 'string') cvData.translatedSignature = '';
      if (typeof cvData.demoMode !== 'boolean') cvData.demoMode = false;
      if (cvData.demoMode && !cvData.demoType) {
        cvData.demoType = /^ANDIKA/i.test(String(cvData.name || '')) ? 'professional' : 'graduate';
      }
      if (cvData.demoMode && (cvData.inputLanguage !== UI_LANGUAGE || cvData.documentLanguage !== UI_LANGUAGE)) {
        var savedSampleType = cvData.demoType;
        var savedDesign = {
          template: cvData.template,
          fontFamily: cvData.fontFamily,
          fontScale: cvData.fontScale,
          accentColor: cvData.accentColor,
          photo: cvData.photo
        };
        cvData = sampleForLanguage(savedSampleType, UI_LANGUAGE);
        cvData.demoType = savedSampleType;
        cvData.template = savedDesign.template;
        cvData.fontFamily = savedDesign.fontFamily;
        cvData.fontScale = savedDesign.fontScale;
        cvData.accentColor = savedDesign.accentColor;
        cvData.photo = savedDesign.photo;
      }
      if (ACTIVE_PROFILE === 'ai-agent' && !cvData.aiResumePresetUpdatedV2) {
        var aiMigrationLanguage = cvData.inputLanguage === 'en' ? 'en' : 'id';
        var refreshedAiPreset = sampleForLanguage('ai-agent', aiMigrationLanguage);
        var previousAiSummary = aiMigrationLanguage === 'en'
          ? 'Informatics student at Universitas Teknokrat Indonesia (2023–present) with hands-on experience building Python-based web applications and data-driven business tools. Developed projects using Flask, FastAPI, SQLAlchemy, SQLite/PostgreSQL, Docker, and automated tests. Interested in AI agent workflows, secure API integrations, financial-data accuracy, and human-in-the-loop systems; currently expanding practical experience in agentic AI development.'
          : 'Mahasiswa Informatika Universitas Teknokrat Indonesia (2023–sekarang) dengan pengalaman praktik membangun aplikasi web berbasis Python dan sistem pengelolaan data. Mengembangkan proyek menggunakan Flask, FastAPI, SQLAlchemy, SQLite/PostgreSQL, Docker, serta pengujian otomatis. Tertarik pada pengembangan AI agent, integrasi API yang aman, akurasi data keuangan, dan alur kerja human-in-the-loop; sedang memperluas pengalaman praktis di bidang agentic AI.';
        if (cvData.title === 'Junior AI / Agentic Systems Developer') cvData.title = refreshedAiPreset.title;
        if (cvData.summary === previousAiSummary) cvData.summary = refreshedAiPreset.summary;
        var hasLocalLlmProject = cvData.experiences.some(function (item) {
          return /Local LLM Deployment/i.test(String(item.role || '') + ' ' + String(item.company || ''));
        });
        if (!hasLocalLlmProject && refreshedAiPreset.experiences.length) {
          cvData.experiences.unshift(clone(refreshedAiPreset.experiences[0]));
        }
        var previousAiSkills = 'Python, Flask, FastAPI, REST API Development, SQL, PostgreSQL, SQLite, SQLAlchemy, Database Migrations, Data Import/Export, Docker, Docker Compose, Linux Fundamentals, Git, pytest, JavaScript, React, HTML, CSS, Backend Development, Database Design, Troubleshooting';
        var previousAiSkillsEn = previousAiSkills;
        if (cvData.skills === previousAiSkills || cvData.skills === previousAiSkillsEn) {
          cvData.skills = refreshedAiPreset.skills;
        } else {
          var existingAiSkills = String(cvData.skills || '').split(',').map(function (skill) { return skill.trim(); }).filter(Boolean);
          ['Local LLM Inference', 'Ollama', 'Open WebUI'].forEach(function (skill) {
            if (existingAiSkills.map(function (item) { return item.toLowerCase(); }).indexOf(skill.toLowerCase()) === -1) {
              existingAiSkills.push(skill);
            }
          });
          cvData.skills = existingAiSkills.join(', ');
        }
        cvData.translatedFields = {};
        cvData.translatedSignature = '';
        cvData.aiResumePresetUpdatedV2 = true;
        saveData();
      }

      if (ACTIVE_PROFILE === 'ai-agent' && !cvData.aiResumePresetUpdatedV3) {
        var aiV3Language = cvData.inputLanguage === 'en' ? 'en' : 'id';
        var aiV3Preset = sampleForLanguage('ai-agent', aiV3Language);
        var attendanceProject = aiV3Preset.experiences.filter(function (item) {
          return /Smart Attendance UTI/i.test(String(item.role || '') + ' ' + String(item.company || ''));
        })[0];
        var alreadyHasAttendance = cvData.experiences.some(function (item) {
          return /Smart Attendance UTI/i.test(String(item.role || '') + ' ' + String(item.company || ''));
        });
        if (attendanceProject && !alreadyHasAttendance) {
          cvData.experiences.unshift(clone(attendanceProject));
        }
        var cvSkills = String(cvData.skills || '').split(',').map(function (skill) { return skill.trim(); }).filter(Boolean);
        ['Computer Vision', 'OpenCV', 'MediaPipe', 'Face Verification', 'Face Matching', 'Basic Liveness Checks'].forEach(function (skill) {
          var found = cvSkills.some(function (existing) { return existing.toLowerCase() === skill.toLowerCase(); });
          if (!found) cvSkills.push(skill);
        });
        cvData.skills = cvSkills.join(', ');
        cvData.aiResumePresetUpdatedV3 = true;
        saveData();
      }

      if (ACTIVE_PROFILE === 'frontend' && !cvData.frontendSeoAgentPresetAdded) {
        var seoAgentPreset = sampleForLanguage('frontend', UI_LANGUAGE).experiences.filter(function (item) {
          return /Firgi SEO Agent/i.test(String(item.role || ''));
        })[0];
        var hasSeoAgentProject = cvData.experiences.some(function (item) {
          return /Firgi SEO Agent/i.test([item.role, item.company].join(' '));
        });
        if (seoAgentPreset && !hasSeoAgentProject) {
          cvData.experiences.push(clone(seoAgentPreset));
        }
        cvData.frontendSeoAgentPresetAdded = true;
        saveData();
      }
    } catch (error) {
      console.warn('CV data could not be loaded:', error);
      cvData = clone(DEFAULT_DATA);
    }
  }
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }
  function setFieldValues() {
    document.querySelectorAll('[data-field]').forEach(function (field) {
      var key = field.getAttribute('data-field');
      if (Object.prototype.hasOwnProperty.call(cvData, key)) field.value = cvData[key] || '';
    });
    document.getElementById('font-family').value = cvData.fontFamily;
    document.getElementById('font-scale').value = cvData.fontScale;
    document.getElementById('custom-color').value = safeAccent(cvData.accentColor);
    document.getElementById('input-language').value = cvData.inputLanguage;
    document.getElementById('document-language').value = cvData.documentLanguage;
    updatePhotoPreview();
    updateDemoNotice();
    updateTranslationUI();
  }
  function updateDemoNotice() {
    var notice = document.getElementById('demo-notice');
    if (notice) notice.hidden = !cvData.demoMode;
  }

  function clearTranslationCache() {
    cvData.translatedFields = {};
    cvData.translatedSignature = '';
  }

  function collectTranslationSegments(data) {
    var segments = [];
    var setters = {};
    function add(id, value, setter) {
      var text = String(value == null ? '' : value);
      if (!text.trim()) return;
      segments.push({ id: id, text: text });
      setters[id] = setter;
    }

    add('title', data.title, function (value) { data.title = value; });
    add('summary', data.summary, function (value) { data.summary = value; });

    (data.experiences || []).forEach(function (item, index) {
      add('experiences.' + index + '.role', item.role, function (value) { item.role = value; });
      (item.bullets || []).forEach(function (bullet, bulletIndex) {
        add('experiences.' + index + '.bullets.' + bulletIndex, bullet, function (value) {
          item.bullets[bulletIndex] = value;
        });
      });
    });

    (data.educations || []).forEach(function (item, index) {
      add('educations.' + index + '.degree', item.degree, function (value) { item.degree = value; });
      add('educations.' + index + '.note', item.note, function (value) { item.note = value; });
    });

    (data.certifications || []).forEach(function (item, index) {
      add('certifications.' + index + '.name', item.name, function (value) { item.name = value; });
    });

    var skills = String(data.skills || '').split(',').map(function (item) { return item.trim(); });
    skills.forEach(function (skill, index) {
      add('skills.' + index, skill, function (value) { skills[index] = value; });
    });
    if (skills.length) setters.__skills = function () { data.skills = skills.join(', '); };

    var languageLines = String(data.languages || '').split('\n');
    languageLines.forEach(function (line, index) {
      add('languages.' + index, line, function (value) { languageLines[index] = value; });
    });
    if (languageLines.length) setters.__languages = function () { data.languages = languageLines.join('\n'); };

    return { segments: segments, setters: setters };
  }

  function translationSignature() {
    var collected = collectTranslationSegments(cvData);
    return JSON.stringify({
      source: cvData.inputLanguage,
      target: cvData.documentLanguage,
      segments: collected.segments
    });
  }

  function translationReady() {
    if (cvData.documentLanguage === cvData.inputLanguage) return true;
    return !!cvData.translatedSignature && cvData.translatedSignature === translationSignature();
  }

  function buildRenderData() {
    var data = clone(cvData);
    if (cvData.documentLanguage !== cvData.inputLanguage && translationReady()) {
      var collected = collectTranslationSegments(data);
      collected.segments.forEach(function (segment) {
        if (Object.prototype.hasOwnProperty.call(cvData.translatedFields, segment.id)) {
          collected.setters[segment.id](cvData.translatedFields[segment.id]);
        }
      });
      if (collected.setters.__skills) collected.setters.__skills();
      if (collected.setters.__languages) collected.setters.__languages();
      renderLanguage = cvData.documentLanguage;
    } else {
      renderLanguage = cvData.inputLanguage;
    }
    return data;
  }

  var DOCUMENT_LABELS = {
    id: {
      summary: 'Ringkasan Profesional', experience: 'Pengalaman & Proyek', education: 'Pendidikan',
      certificates: 'Sertifikasi & Pelatihan', skills: 'Keahlian', languages: 'Bahasa',
      contact: 'Kontak', profile: 'Profil Profesional'
    },
    en: {
      summary: 'Professional Summary', experience: 'Experience & Projects', education: 'Education',
      certificates: 'Certifications & Training', skills: 'Skills', languages: 'Languages',
      contact: 'Contact', profile: 'Professional Profile'
    }
  };
  function docText(key) {
    return DOCUMENT_LABELS[renderLanguage][key] || DOCUMENT_LABELS.id[key] || key;
  }

  function translationFieldLabel(id) {
    var parts = id.split('.');
    if (id === 'title') return UI_LANGUAGE === 'en' ? 'Target role / job title' : 'Posisi yang dituju / jabatan';
    if (id === 'summary') return UI_LANGUAGE === 'en' ? 'Professional summary' : 'Ringkasan profesional';
    if (parts[0] === 'experiences') {
      var experienceLabel = uiText('experience') + ' #' + (Number(parts[1]) + 1);
      if (parts[2] === 'role') return experienceLabel + ' — ' + uiText('role');
      return experienceLabel + ' — ' + (UI_LANGUAGE === 'en' ? 'Achievement / bullet #' : 'Pencapaian / poin #') + (Number(parts[3]) + 1);
    }
    if (parts[0] === 'educations') {
      var educationLabel = uiText('education') + ' #' + (Number(parts[1]) + 1);
      return educationLabel + (parts[2] === 'degree'
        ? (UI_LANGUAGE === 'en' ? ' — Degree / major' : ' — Gelar / jurusan')
        : (UI_LANGUAGE === 'en' ? ' — Academic note' : ' — Catatan akademik'));
    }
    if (parts[0] === 'certifications') return uiText('certification') + ' #' + (Number(parts[1]) + 1) + ' — ' + uiText('certificationName');
    if (parts[0] === 'skills') return (UI_LANGUAGE === 'en' ? 'Skill' : 'Keahlian') + ' #' + (Number(parts[1]) + 1);
    if (parts[0] === 'languages') return (UI_LANGUAGE === 'en' ? 'Language' : 'Bahasa') + ' #' + (Number(parts[1]) + 1);
    return id;
  }

  function renderTranslationReview() {
    var panel = document.getElementById('translation-review');
    var list = document.getElementById('translation-review-list');
    if (!panel || !list) return;

    var ready = cvData.documentLanguage !== cvData.inputLanguage && translationReady();
    var segments = ready ? collectTranslationSegments(cvData).segments : [];
    var items = segments.filter(function (segment) {
      return Object.prototype.hasOwnProperty.call(cvData.translatedFields || {}, segment.id);
    });

    if (!ready || !items.length) {
      panel.hidden = true;
      list.innerHTML = '';
      return;
    }

    panel.hidden = false;
    var existing = Array.prototype.slice.call(list.querySelectorAll('[data-translation-id]'));
    var sameStructure = existing.length === items.length && existing.every(function (field, index) {
      return field.getAttribute('data-translation-id') === items[index].id;
    });

    if (sameStructure) {
      existing.forEach(function (field) {
        var id = field.getAttribute('data-translation-id');
        var value = String(cvData.translatedFields[id] || '');
        if (document.activeElement !== field && field.value !== value) field.value = value;
      });
      return;
    }

    list.innerHTML = items.map(function (item) {
      return '<label class="translation-edit-field"><span>' + escapeHtml(translationFieldLabel(item.id)) +
        '</span><textarea rows="2" maxlength="1800" data-translation-id="' + escapeHtml(item.id) + '">' +
        escapeHtml(cvData.translatedFields[item.id]) + '</textarea></label>';
    }).join('');
    panel.open = true;
  }

  function updateTranslationUI() {
    var button = document.getElementById('translate-button');
    var status = document.getElementById('translation-status');
    var download = document.getElementById('download-button');
    if (!button || !status) return;
    var needed = cvData.documentLanguage !== cvData.inputLanguage;
    var ready = translationReady();
    button.disabled = !needed;
    button.textContent = !needed
      ? uiText('noTranslate')
      : (ready ? uiText('updateTranslation') : uiText('translatePreview'));
    status.textContent = !needed
      ? uiText('inputSame')
      : (ready
        ? uiText('translateReady')
        : uiText('translateNeeded'));
    if (download) {
      download.disabled = needed && !ready;
      download.title = needed && !ready
        ? uiText('translateDownloadTitle') + cvData.documentLanguage.toUpperCase()
        : uiText('downloadTitle');
    }
    renderTranslationReview();
  }

  function decodeTranslation(value) {
    return String(value || '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, function (match, entity) {
      var lower = entity.toLowerCase();
      var named = {
        amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0'
      };
      if (Object.prototype.hasOwnProperty.call(named, lower)) return named[lower];
      var codePoint = lower.indexOf('#x') === 0
        ? parseInt(lower.slice(2), 16)
        : parseInt(lower.slice(1), 10);
      if (!Number.isFinite(codePoint) || codePoint < 0 || codePoint > 0x10ffff) return match;
      try { return String.fromCodePoint(codePoint); } catch (error) { return match; }
    });
  }

  function translateCV() {
    if (cvData.documentLanguage === cvData.inputLanguage) {
      showToast(uiText('languageSame'));
      return Promise.resolve(true);
    }

    var collected = collectTranslationSegments(cvData);
    var requestedSignature = translationSignature();
    if (!collected.segments.length) {
      cvData.translatedFields = {};
      cvData.translatedSignature = translationSignature();
      saveData();
      renderPreview();
      updateTranslationUI();
      showToast(uiText('noText'));
      return Promise.resolve(true);
    }

    var button = document.getElementById('translate-button');
    var status = document.getElementById('translation-status');
    if (button) {
      button.disabled = true;
      button.textContent = uiText('translating');
    }
    if (status) status.textContent = uiText('translateSending');

    return fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CV-UI-Language': UI_LANGUAGE
      },
      body: JSON.stringify({
        sourceLanguage: cvData.inputLanguage,
        targetLanguage: cvData.documentLanguage,
        segments: collected.segments
      })
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (payload) {
        if (!response.ok) throw new Error(payload.error || uiText('translationRequestError'));
        return payload;
      });
    }).then(function (payload) {
      if (!Array.isArray(payload.translations) || payload.translations.length !== collected.segments.length) {
        throw new Error(uiText('translationIncomplete'));
      }
      if (requestedSignature !== translationSignature()) {
        throw new Error(UI_LANGUAGE === 'en'
          ? 'Your CV changed while translation was running. Please translate it again.'
          : 'CV berubah saat proses terjemahan berlangsung. Silakan terjemahkan kembali.');
      }
      var fields = {};
      payload.translations.forEach(function (item) {
        if (item && typeof item.id === 'string' && typeof item.text === 'string' &&
            Object.prototype.hasOwnProperty.call(collected.setters, item.id)) {
          fields[item.id] = decodeTranslation(item.text);
        }
      });
      cvData.translatedFields = fields;
      cvData.translatedSignature = requestedSignature;
      saveData();
      renderPreview();
      updateTranslationUI();
      showToast(uiText('translationSuccess'));
      return true;
    }).catch(function (error) {
      if (status) status.textContent = error.message || 'Terjemahan gagal. Silakan coba lagi.';
      showToast(error.message || 'Terjemahan gagal. Silakan coba lagi.');
      updateTranslationUI();
      return false;
    });
  }

  function loadSample(which) {
    cvData = sampleForLanguage(which, UI_LANGUAGE);
    cvData.demoType = which === 'professional' ? 'professional' : 'graduate';
    saveData();
    renderAll();
    fitZoom();
    showToast(uiText('loadedSample'));
  }

  function updatePhotoPreview() {
    var preview = document.getElementById('photo-preview');
    var remove = document.getElementById('remove-photo');
    if (cvData.photo) {
      preview.innerHTML = '<img src="' + cvData.photo + '" alt="' + (UI_LANGUAGE === 'en' ? 'CV profile photo' : 'Foto profil CV') + '">';
      remove.hidden = false;
    } else {
      preview.textContent = UI_LANGUAGE === 'en' ? 'PHOTO' : 'FOTO';
      remove.hidden = true;
    }
  }
  function field(label, value, list, index, key, placeholder, wide) {
    return '<label class="field' + (wide ? ' field-wide' : '') + '"><span>' + label + '</span><input data-list="' + list + '" data-index="' + index + '" data-key="' + key + '" value="' + escapeHtml(value) + '" placeholder="' + escapeHtml(placeholder || '') + '" maxlength="180"></label>';
  }
  function textAreaField(label, value, list, index, key, placeholder) {
    return '<label class="field field-wide"><span>' + label + '</span><textarea data-list="' + list + '" data-index="' + index + '" data-key="' + key + '" rows="3" maxlength="1200" placeholder="' + escapeHtml(placeholder || '') + '">' + escapeHtml(value) + '</textarea></label>';
  }
  function renderExperiences() {
    var container = document.getElementById('experience-list');
    if (!cvData.experiences.length) {
      container.innerHTML = '<div class="empty-list">' + uiText('emptyExperience') + '</div>';
      return;
    }
    container.innerHTML = cvData.experiences.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>' + uiText('experience') + ' #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="experiences" data-index="' + index + '">' + uiText('remove') + '</button></div><div class="form-grid">' +
        field(uiText('role'), item.role, 'experiences', index, 'role', uiText('rolePlaceholder'), true) +
        field(uiText('organization'), item.company, 'experiences', index, 'company', uiText('organizationPlaceholder'), true) +
        field(uiText('period'), item.period, 'experiences', index, 'period', 'Jan 2025 – Mar 2025', false) +
        field(uiText('location'), item.location, 'experiences', index, 'location', uiText('locationPlaceholder'), false) +
        textAreaField(uiText('contribution'), (item.bullets || []).join('\n'), 'experiences', index, 'bullets', uiText('contributionPlaceholder')) +
        '</div></article>';
    }).join('');
  }
  function renderEducations() {
    var container = document.getElementById('education-list');
    if (!cvData.educations.length) {
      container.innerHTML = '<div class="empty-list">' + uiText('emptyEducation') + '</div>';
      return;
    }
    container.innerHTML = cvData.educations.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>' + uiText('education') + ' #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="educations" data-index="' + index + '">' + uiText('remove') + '</button></div><div class="form-grid">' +
        field(uiText('school'), item.school, 'educations', index, 'school', uiText('schoolPlaceholder'), true) +
        field(uiText('degree'), item.degree, 'educations', index, 'degree', uiText('degreePlaceholder'), true) +
        field(uiText('graduation'), item.period, 'educations', index, 'period', '2023 – 2027', false) +
        field(uiText('city'), item.location, 'educations', index, 'location', uiText('locationPlaceholder'), false) +
        textAreaField(uiText('achievement'), item.note, 'educations', index, 'note', uiText('achievementPlaceholder')) +
        '</div></article>';
    }).join('');
  }
  function renderCertifications() {
    var container = document.getElementById('certification-list');
    if (!cvData.certifications.length) {
      container.innerHTML = '<div class="empty-list">' + uiText('emptyCertification') + '</div>';
      return;
    }
    container.innerHTML = cvData.certifications.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>' + uiText('certification') + ' #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="certifications" data-index="' + index + '">' + uiText('remove') + '</button></div><div class="form-grid">' +
        field(uiText('certificationName'), item.name, 'certifications', index, 'name', uiText('certificationName'), true) +
        field(uiText('issuer'), item.issuer, 'certifications', index, 'issuer', uiText('issuer'), false) +
        field(uiText('year'), item.year, 'certifications', index, 'year', '2026', false) +
        '</div></article>';
    }).join('');
  }
  function renderLists() {
    renderExperiences();
    renderEducations();
    renderCertifications();
  }
  function section(title, html) {
    if (!html) return '';
    return '<section class="cv-section"><h2 class="cv-section-title">' + title + '</h2><div class="cv-section-content">' + html + '</div></section>';
  }
  function contactLine() {
    return [renderData.email, renderData.phone, renderData.location, renderData.linkedin, renderData.website].filter(Boolean).map(escapeHtml).join(' <span aria-hidden="true">·</span> ');
  }
  function itemList(items, headingKey, subKey, dateKey, noteKey) {
    return items.map(function (item) {
      var heading = item[headingKey] || '';
      var sub = item[subKey] || '';
      var location = item.location || '';
      var subline = [sub, location].filter(Boolean).map(escapeHtml).join(' · ');
      var date = item[dateKey] || '';
      var bullets = Array.isArray(item.bullets) ? item.bullets : [];
      var notes = bullets.length ? '<ul>' + bullets.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join('') + '</ul>' : '';
      var extra = item[noteKey] ? '<p class="cv-note">' + escapeHtml(item[noteKey]) + '</p>' : '';
      if (!heading && !subline && !date && !notes && !extra) return '';
      return '<div class="cv-item"><div class="cv-item-head"><h3 class="cv-item-title">' + escapeHtml(heading) + '</h3><span class="cv-item-date">' + escapeHtml(date) + '</span></div>' +
        (subline ? '<p class="cv-item-sub">' + subline + '</p>' : '') + notes + extra + '</div>';
    }).join('');
  }
  function summaryHtml() {
    return renderData.summary.trim() ? '<p class="cv-summary">' + escapeHtml(renderData.summary.trim()) + '</p>' : '';
  }
  function skillHtml(chips) {
    var items = String(renderData.skills || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!items.length) return '';
    if (chips) return '<div class="cv-chip-list">' + items.map(function (x) { return '<span class="cv-chip">' + escapeHtml(x) + '</span>'; }).join('') + '</div>';
    return '<p class="cv-summary">' + items.map(escapeHtml).join(' · ') + '</p>';
  }
  function languagesHtml() {
    var lines = String(renderData.languages || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    return lines.length ? '<ul>' + lines.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ul>' : '';
  }
  function certHtml() {
    return renderData.certifications.map(function (item) {
      if (!item.name) return '';
      return '<div class="cv-item"><div class="cv-item-head"><h3 class="cv-item-title">' + escapeHtml(item.name) + '</h3><span class="cv-item-date">' + escapeHtml(item.year) + '</span></div>' + (item.issuer ? '<p class="cv-item-sub">' + escapeHtml(item.issuer) + '</p>' : '') + '</div>';
    }).join('');
  }
  function headerHtml(showPhoto, centered) {
    var photo = showPhoto && renderData.photo ? '<img class="cv-photo" src="' + renderData.photo + '" alt="' + (renderLanguage === 'en' ? 'Profile photo' : 'Foto profil') + '">' : '';
    var info = '<div class="cv-identity"><p class="cv-name">' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</p>' +
      (renderData.title ? '<p class="cv-role">' + escapeHtml(renderData.title) + '</p>' : '') +
      '<div class="cv-contact">' + contactLine() + '</div></div>';
    if (centered) return '<header class="cv-header">' + info + '</header>';
    return '<header class="cv-header">' + info + photo + '</header>';
  }
  function renderATS() {
    var experience = itemList(renderData.experiences, 'role', 'company', 'period', null);
    var education = itemList(renderData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-ats"><header class="cv-header"><p class="cv-name">' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</p>' +
      (renderData.title ? '<p class="cv-role">' + escapeHtml(renderData.title) + '</p>' : '') +
      '<div class="cv-contact">' + contactLine() + '</div></header>' +
      section(docText('summary'), summaryHtml()) +
      section(docText('experience'), experience) +
      section(docText('education'), education) +
      section(docText('certificates'), certHtml()) +
      section(docText('skills'), skillHtml(false)) +
      section(docText('languages'), languagesHtml()) + '</div>';
  }
  function renderModern() {
    var contact = renderData.email || renderData.phone || renderData.location || renderData.linkedin || renderData.website ? '<section class="cv-section"><h2 class="cv-section-title">' + docText('contact') + '</h2><div class="cv-section-content"><div class="cv-contact">' + contactLine() + '</div></div></section>' : '';
    var exp = itemList(renderData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(renderData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-modern"><aside class="cv-sidebar">' +
      (renderData.photo ? '<img class="cv-photo" src="' + renderData.photo + '" alt="' + (renderLanguage === 'en' ? 'Profile photo' : 'Foto profil') + '">' : '') +
      '<p class="cv-name">' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</p>' +
      (renderData.title ? '<p class="cv-role">' + escapeHtml(renderData.title) + '</p>' : '') +
      contact + section(docText('skills'), skillHtml(true)) + section(docText('languages'), languagesHtml()) +
      '</aside><div class="cv-main">' + section(docText('profile'), summaryHtml()) + section(docText('experience'), exp) +
      section(docText('education'), edu) + section(docText('certificates'), certHtml()) + '</div></div>';
  }
  function renderExecutive() {
    var exp = itemList(renderData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(renderData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-executive">' + headerHtml(true, false) +
      '<div class="cv-body">' + section(docText('profile'), summaryHtml()) +
      '<div class="cv-two-col"><div>' + section(docText('experience'), exp) + section(docText('education'), edu) + '</div>' +
      '<div>' + section(docText('skills'), skillHtml(true)) + section(docText('certificates'), certHtml()) + section(docText('languages'), languagesHtml()) + '</div></div></div></div>';
  }
  function renderSwiss() {
    var exp = itemList(renderData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(renderData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-swiss">' + headerHtml(false, false) +
      section(docText('profile'), summaryHtml()) + section(docText('experience'), exp) + section(docText('education'), edu) +
      section(docText('skills'), skillHtml(false)) + section(docText('certificates'), certHtml()) + section(docText('languages'), languagesHtml()) + '</div>';
  }
  function renderPreview() {
    var target = document.getElementById('cv-render-target');
    var renderer = { ats: renderATS, modern: renderModern, executive: renderExecutive, swiss: renderSwiss };
    renderData = buildRenderData();
    var accent = safeAccent(renderData.accentColor);
    var html = renderer[renderData.template] ? renderer[renderData.template]() : renderATS();
    target.innerHTML = html;
    var doc = target.querySelector('.cv-doc');
    if (doc) {
      doc.lang = renderLanguage;
      doc.style.setProperty('--cv-accent', accent);
      doc.classList.add('font-' + renderData.fontFamily, 'scale-' + renderData.fontScale);
    }
    document.getElementById('active-template').textContent = {
      ats: 'ATS Classic', modern: 'Modern Sidebar', executive: 'Executive', swiss: 'Swiss Grid'
    }[renderData.template] || 'ATS Classic';
    document.querySelectorAll('[data-template]').forEach(function (button) {
      var selected = button.getAttribute('data-template') === cvData.template;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    var pending = cvData.documentLanguage !== cvData.inputLanguage && !translationReady();
    var previewStatus = document.getElementById('preview-language-status');
    if (previewStatus) previewStatus.textContent = pending
      ? uiText('previewPending') + cvData.documentLanguage.toUpperCase() + '.'
      : uiText('document') + cvData.documentLanguage.toUpperCase();
    updateTranslationUI();
  }
  function renderAll() {
    setFieldValues();
    renderLists();
    renderPreview();
    document.getElementById('font-family').value = cvData.fontFamily;
    document.getElementById('font-scale').value = cvData.fontScale;
    document.getElementById('custom-color').value = safeAccent(cvData.accentColor);
    document.querySelectorAll('[data-color]').forEach(function (button) {
      button.classList.toggle('selected', button.getAttribute('data-color').toLowerCase() === safeAccent(cvData.accentColor).toLowerCase());
    });
  }
  function switchTab(name) {
    document.querySelectorAll('[data-tab]').forEach(function (button) {
      var active = button.getAttribute('data-tab') === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-panel]').forEach(function (panel) {
      var active = panel.getAttribute('data-panel') === name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }
  function makeEmptyItem(list) {
    if (list === 'experiences') return { role: '', company: '', period: '', location: '', bullets: [] };
    if (list === 'educations') return { school: '', degree: '', period: '', location: '', note: '' };
    return { name: '', issuer: '', year: '' };
  }
  function addItem(list) {
    if (!Array.isArray(cvData[list])) return;
    cvData[list].push(makeEmptyItem(list));
    cvData.demoMode = false;
    clearTranslationCache();
    updateDemoNotice();
    renderLists();
    saveData();
    renderPreview();
  }
  function removeItem(list, index) {
    if (!Array.isArray(cvData[list]) || index < 0 || index >= cvData[list].length) return;
    cvData[list].splice(index, 1);
    cvData.demoMode = false;
    clearTranslationCache();
    updateDemoNotice();
    renderLists();
    saveData();
    renderPreview();
  }
  function setZoom(next) {
    zoom = Math.max(0.42, Math.min(1.05, next));
    var scale = document.getElementById('paper-scale');
    var viewport = document.getElementById('paper-viewport');
    var paper = document.getElementById('cv-paper');
    if (!scale || !viewport || !paper) return;
    scale.style.transform = 'scale(' + zoom + ')';
    scale.style.marginBottom = (paper.offsetHeight * (zoom - 1)) + 'px';
    document.getElementById('zoom-label').textContent = Math.round(zoom * 100) + '%';
  }
  function fitZoom() {
    var pane = document.getElementById('paper-viewport');
    var paper = document.getElementById('cv-paper');
    if (!pane || !paper) return;
    var available = Math.max(270, pane.clientWidth - 40);
    var natural = paper.offsetWidth || 794;
    setZoom(Math.min(1, available / natural));
  }
  function switchMobilePreview(preview) {
    var editor = document.getElementById('editor-pane');
    var pane = document.getElementById('preview-pane');
    var editorButton = document.getElementById('mobile-editor-button');
    var previewButton = document.getElementById('mobile-preview-button');
    if (window.innerWidth > 800) return;
    editor.classList.toggle('mobile-hidden', preview);
    pane.classList.toggle('mobile-active', preview);
    editorButton.classList.toggle('is-active', !preview);
    previewButton.classList.toggle('is-active', preview);
    if (preview) window.setTimeout(fitZoom, 40);
  }
  function resetAll() {
    if (!window.confirm(uiText('resetConfirm'))) return;
    cvData = clone(DEFAULT_DATA);
    cvData.inputLanguage = UI_LANGUAGE;
    cvData.documentLanguage = UI_LANGUAGE;
    saveData();
    renderAll();
    switchTab('profile');
    switchMobilePreview(false);
    fitZoom();
    showToast(uiText('emptyReset'));
  }
  function compressPhoto(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) {
        reject(new Error(UI_LANGUAGE === 'en' ? 'Use a JPG, PNG, or WebP photo.' : 'Gunakan foto JPG, PNG, atau WebP.'));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        reject(new Error(UI_LANGUAGE === 'en' ? 'The maximum photo size is 5 MB.' : 'Ukuran foto maksimal 5 MB.'));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error(UI_LANGUAGE === 'en' ? 'The photo could not be read.' : 'Foto tidak dapat dibaca.')); };
      reader.onload = function () {
        var image = new Image();
        image.onerror = function () { reject(new Error(UI_LANGUAGE === 'en' ? 'The photo file is invalid.' : 'File foto tidak valid.')); };
        image.onload = function () {
          var max = 700;
          var ratio = Math.min(1, max / Math.max(image.width, image.height));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * ratio));
          canvas.height = Math.max(1, Math.round(image.height * ratio));
          var context = canvas.getContext('2d');
          if (!context) { reject(new Error(UI_LANGUAGE === 'en' ? 'Your browser does not support photo processing.' : 'Browser tidak mendukung pemrosesan foto.')); return; }
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  function downloadPDF() {
    if (cvData.demoMode && !window.confirm(uiText('demoDownloadConfirm'))) return;
    if (cvData.documentLanguage !== cvData.inputLanguage && !translationReady()) {
      showToast(uiText('translateBeforeDownload'));
      return;
    }
    renderPreview();
    var originalTitle = document.title;
    var fileName = (cvData.name || 'CV-Saya').trim().replace(/[^a-z0-9\- ]/gi, '').replace(/\s+/g, '-').slice(0, 60);
    var languageSuffix = cvData.documentLanguage === 'en' ? '-EN' : '-ID';
    document.title = 'CV-' + (fileName || 'Saya') + languageSuffix;
    window.print();
    window.setTimeout(function () { document.title = originalTitle; }, 1200);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyStaticCopy();
    loadData();
    renderAll();
    document.querySelectorAll('[data-ui-language]').forEach(function (button) {
      button.addEventListener('click', function () {
        setInterfaceLanguage(button.getAttribute('data-ui-language'));
      });
    });
    document.querySelectorAll('[data-field]').forEach(function (field) {
      field.addEventListener('input', function () {
        cvData[field.getAttribute('data-field')] = field.value;
        cvData.demoMode = false;
        clearTranslationCache();
        updateDemoNotice();
        saveData();
        renderPreview();
      });
    });
    document.querySelectorAll('[data-tab]').forEach(function (button) {
      button.addEventListener('click', function () { switchTab(button.getAttribute('data-tab')); });
    });
    document.querySelectorAll('[data-template]').forEach(function (button) {
      button.addEventListener('click', function () {
        cvData.template = button.getAttribute('data-template');
        saveData();
        renderPreview();
        fitZoom();
      });
    });
    document.querySelectorAll('[data-add]').forEach(function (button) {
      button.addEventListener('click', function () { addItem(button.getAttribute('data-add')); });
    });
    ['experience-list','education-list','certification-list'].forEach(function (id) {
      var container = document.getElementById(id);
      container.addEventListener('input', function (event) {
        var field = event.target.closest('[data-list]');
        if (!field) return;
        var list = field.getAttribute('data-list');
        var index = Number(field.getAttribute('data-index'));
        var key = field.getAttribute('data-key');
        if (!Array.isArray(cvData[list]) || !cvData[list][index]) return;
        cvData[list][index][key] = key === 'bullets' ? cleanList(field.value) : field.value;
        cvData.demoMode = false;
        clearTranslationCache();
        updateDemoNotice();
        saveData();
        renderPreview();
      });
      container.addEventListener('click', function (event) {
        var button = event.target.closest('[data-remove]');
        if (button) removeItem(button.getAttribute('data-remove'), Number(button.getAttribute('data-index')));
      });
    });
    document.getElementById('input-language').addEventListener('change', function (event) {
      cvData.demoMode = false;
      updateDemoNotice();
      cvData.inputLanguage = event.target.value === 'en' ? 'en' : 'id';
      if (cvData.inputLanguage === cvData.documentLanguage) clearTranslationCache();
      else clearTranslationCache();
      saveData();
      renderPreview();
    });
    document.getElementById('document-language').addEventListener('change', function (event) {
      cvData.demoMode = false;
      updateDemoNotice();
      cvData.documentLanguage = event.target.value === 'en' ? 'en' : 'id';
      clearTranslationCache();
      saveData();
      renderPreview();
      if (cvData.documentLanguage !== cvData.inputLanguage) {
        showToast(uiText('selectTranslateTarget'));
      }
    });
    document.getElementById('translate-button').addEventListener('click', translateCV);
    document.getElementById('translation-review-list').addEventListener('input', function (event) {
      var field = event.target.closest('[data-translation-id]');
      if (!field) return;
      var id = field.getAttribute('data-translation-id');
      if (!Object.prototype.hasOwnProperty.call(cvData.translatedFields || {}, id)) return;
      cvData.translatedFields[id] = field.value;
      saveData();
      renderPreview();
    });
    document.querySelectorAll('[data-sample]').forEach(function (button) {
      button.addEventListener('click', function () { loadSample(button.getAttribute('data-sample')); });
    });
    document.getElementById('font-family').addEventListener('change', function (event) {
      cvData.fontFamily = event.target.value;
      saveData();
      renderPreview();
    });
    document.getElementById('font-scale').addEventListener('change', function (event) {
      cvData.fontScale = event.target.value;
      saveData();
      renderPreview();
    });
    document.querySelectorAll('[data-color]').forEach(function (button) {
      button.addEventListener('click', function () {
        cvData.accentColor = safeAccent(button.getAttribute('data-color'));
        document.getElementById('custom-color').value = cvData.accentColor;
        saveData();
        renderPreview();
        document.querySelectorAll('[data-color]').forEach(function (b) { b.classList.toggle('selected', b === button); });
      });
    });
    document.getElementById('custom-color').addEventListener('input', function (event) {
      cvData.accentColor = safeAccent(event.target.value);
      document.querySelectorAll('[data-color]').forEach(function (button) { button.classList.remove('selected'); });
      saveData();
      renderPreview();
    });
    document.getElementById('photo-input').addEventListener('change', function (event) {
      var file = event.target.files && event.target.files[0];
      if (!file) return;
      compressPhoto(file).then(function (dataUrl) {
        cvData.photo = dataUrl;
        cvData.demoMode = false;
        updateDemoNotice();
        updatePhotoPreview();
        saveData();
        renderPreview();
        showToast(uiText('photoAdded'));
      }).catch(function (error) {
        showToast(error.message || uiText('photoError'));
      });
      event.target.value = '';
    });
    document.getElementById('remove-photo').addEventListener('click', function () {
      cvData.photo = '';
      cvData.demoMode = false;
      updateDemoNotice();
      updatePhotoPreview();
      saveData();
      renderPreview();
    });
    document.getElementById('download-button').addEventListener('click', downloadPDF);
    document.getElementById('reset-button').addEventListener('click', resetAll);
    document.getElementById('blank-cv-button').addEventListener('click', function () {
      if (!window.confirm(uiText('blankConfirm'))) return;
      var language = document.documentElement.lang === 'en' ? 'en' : 'id';
      cvData = clone(DEFAULT_DATA);
      cvData.inputLanguage = language;
      cvData.documentLanguage = language;
      saveData();
      renderAll();
      switchTab('profile');
      switchMobilePreview(false);
      fitZoom();
      showToast(uiText('blankReady'));
    });
    document.getElementById('zoom-out').addEventListener('click', function () { setZoom(zoom - 0.06); });
    document.getElementById('zoom-in').addEventListener('click', function () { setZoom(zoom + 0.06); });
    document.getElementById('fit-preview').addEventListener('click', fitZoom);
    document.getElementById('mobile-editor-button').addEventListener('click', function () { switchMobilePreview(false); });
    document.getElementById('mobile-preview-button').addEventListener('click', function () { switchMobilePreview(true); });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 800) {
        document.getElementById('editor-pane').classList.remove('mobile-hidden');
        document.getElementById('preview-pane').classList.remove('mobile-active');
      } else if (document.getElementById('preview-pane').classList.contains('mobile-active')) {
        fitZoom();
      }
    });
    window.setTimeout(fitZoom, 100);
  });
})();