/* Lightweight bilingual layer shared by the offline preview and React build. */
(() => {
  const root = document.getElementById('root');
  if (!root) return;

  const enToId = {
    'Certifications': 'Sertifikasi', 'Projects': 'Proyek', 'Tools': 'Alat', 'Recognition': 'Pencapaian', 'About': 'Tentang', 'Journey': 'Perjalanan', 'Contact': 'Kontak', 'Home': 'Beranda',
    'Motion ': 'Animasi ', 'on': 'aktif', 'off': 'nonaktif', 'Let’s talk': 'Mari berdiskusi', 'Pause animations': 'Jeda animasi', 'Enable animations': 'Aktifkan animasi',
    'Close menu': 'Tutup menu', 'Open menu': 'Buka menu', 'Main navigation': 'Navigasi utama', 'Mobile navigation': 'Navigasi seluler', 'Skip to projects': 'Lewati ke proyek',
    'BUILDING DIGITAL PRODUCTS': 'MEMBANGUN PRODUK DIGITAL', 'Hello, I’m': 'Halo, saya',
    'I build useful digital products, practical systems, and technology-driven experiences — from the first idea to a working product.': 'Saya membangun produk digital yang bermanfaat, sistem praktis, dan pengalaman berbasis teknologi — dari ide awal hingga menjadi produk yang dapat digunakan.',
    'Explore my work': 'Jelajahi karya saya', 'INDONESIA · OPEN TO COLLABORATION': 'INDONESIA · TERBUKA UNTUK KOLABORASI', 'Think clearly.': 'Berpikir jernih.', 'Build deliberately.': 'Membangun dengan terarah.',
    'FEATURED': 'PILIHAN', 'PROJECTS': 'PROYEK', 'PRODUCT': 'PRODUK', 'MINDSET': 'POLA PIKIR', 'ALWAYS': 'SELALU', 'LEARNING': 'BELAJAR', 'VIEW GITHUB': 'LIHAT GITHUB',
    'EXPLORE SOURCE': 'JELAJAHI KODE', 'GITHUB': 'GITHUB', 'SCROLL TO DISCOVER': 'GULIR UNTUK MENJELAJAH', 'SELECTED BUILDS / 2026': 'KARYA TERPILIH / 2026',
    '01 / SELECTED WORK': '01 / KARYA PILIHAN', 'THINGS I’VE BUILT': 'YANG TELAH SAYA BANGUN', 'VIEW ALL PROJECTS': 'LIHAT SEMUA PROYEK', 'FEATURED PROJECTS': 'PROYEK PILIHAN',
    'Project category': 'Kategori proyek', 'All': 'Semua', 'Product': 'Produk', 'Finance': 'Keuangan', 'Education': 'Pendidikan', 'Search': 'Cari',
    'Project or technology…': 'Nama proyek atau teknologi…', 'Search projects': 'Cari proyek', 'No projects match your search.': 'Tidak ada proyek yang cocok dengan pencarian.', 'Reset search': 'Atur ulang pencarian',
    'Load more projects': 'Muat lebih banyak proyek', 'TOOLS I WORK WITH': 'TEKNOLOGI YANG SAYA GUNAKAN', 'THE BUILDING BLOCKS.': 'FONDASI PENGEMBANGAN.',
    'Pause technology rail': 'Jeda deretan teknologi', 'Play technology rail': 'Putar deretan teknologi', 'Previous technologies': 'Teknologi sebelumnya', 'Next technologies': 'Teknologi berikutnya', 'Technology stack, scroll to explore': 'Teknologi yang digunakan, gulir untuk menjelajah',
    '06 / LEARNING RECORD': '06 / CATATAN PEMBELAJARAN', 'CERTIFICATIONS & BADGES': 'SERTIFIKASI & BADGE',
    'Course certificates and training badges from learning platforms. Open each record to view its credential details and verification information.': 'Kumpulan sertifikat kursus dan badge pelatihan. Buka setiap catatan publik untuk melihat detail kredensial pada platform penerbit atau verifikasi.',
    'PUBLIC': 'PUBLIK', 'CREDENTIALS': 'KREDENSIAL', 'COURSE CERTIFICATE': 'SERTIFIKAT KURSUS', 'TRAINING BADGE': 'BADGE PELATIHAN', 'VIEW & VERIFY': 'LIHAT & VERIFIKASI',
    'Each link opens its credential record on the respective issuing or verification platform.': 'Setiap tautan membuka catatan kredensial pada platform penerbit atau verifikasi terkait.',
    'Preview images are from the certificate and badge files. Verification details open on each credential platform.': 'Gambar pratinjau berasal dari file sertifikat dan badge. Detail verifikasi dibuka pada platform masing-masing.',
    'Course certificates and training badges from learning platforms. Open each record to view its credential details and verification information.': 'Sertifikat kursus dan badge pelatihan dari berbagai platform pembelajaran. Buka setiap catatan untuk melihat detail kredensial dan informasi verifikasinya.',
    'ARTIFICIAL INTELLIGENCE': 'KECERDASAN BUATAN', 'AI & MACHINE LEARNING': 'AI & MACHINE LEARNING', 'AI AGENTS': 'AGEN AI', 'AGENTIC AI': 'AGENTIC AI', 'GENERATIVE AI': 'AI GENERATIF', 'AI STRATEGY': 'STRATEGI AI', 'CYBERSECURITY': 'KEAMANAN SIBER', 'PROGRAMMING': 'PEMROGRAMAN', 'CLOUD COMPUTING': 'KOMPUTASI CLOUD',
    'RECOGNITION & CREDENTIALS': 'PENGHARGAAN & KREDENSIAL', 'LET THE': 'BIARKAN', 'WORK SPEAK.': 'KARYA YANG BERBICARA.', 'CRAFT': 'KARYA', 'OVER CLAIMS': 'LEBIH UTAMA DARI KLAIM',
    'Verified awards, certifications, and public recognition can be added here as they become available.': 'Penghargaan, sertifikasi, dan pengakuan publik yang telah terverifikasi dapat ditambahkan di sini ketika tersedia.',
    'PUBLIC RECORD': 'CATATAN PUBLIK', 'PROFILE STATUS': 'STATUS PROFIL', 'No awards listed yet': 'Belum ada penghargaan yang dicantumkan',
    'This section is intentionally kept factual. Add certificates or achievements when you’re ready to publish them.': 'Bagian ini sengaja dibuat faktual. Sertifikat atau pencapaian dapat ditambahkan ketika siap dipublikasikan.',
    'NO UNVERIFIED CLAIMS': 'TANPA KLAIM YANG BELUM TERVERIFIKASI', 'LAST UPDATED · 2026': 'PEMBARUAN TERAKHIR · 2026',
    'A PRACTICAL BUILDING PROCESS': 'PROSES PENGEMBANGAN PRAKTIS', 'FROM IDEA.': 'DARI IDE.', 'TO PRODUCT.': 'MENJADI PRODUK.',
    'Good software connects a real problem to a reliable, understandable solution. Here’s the shift from an unstructured idea to a usable system.': 'Perangkat lunak yang baik menghubungkan masalah nyata dengan solusi yang andal dan mudah dipahami. Inilah perjalanan dari ide yang belum terstruktur menjadi sistem yang siap digunakan.',
    'DISCOVERY · ENGINEERING · ITERATION': 'PENELUSURAN · REKAYASA · ITERASI', 'A REPEATABLE PRODUCT WORKFLOW': 'ALUR KERJA PRODUK YANG TERUKUR',
    '01 / THE IDEA': '01 / IDE', 'PROBLEM': 'MASALAH', 'Understand the workflow': 'Pahami alur kerjanya', 'NOTES · QUESTIONS · REQUIREMENTS': 'CATATAN · PERTANYAAN · KEBUTUHAN',
    '02 / THE PRODUCT': '02 / PRODUK', 'WORKSPACE / OVERVIEW': 'RUANG KERJA / IKHTISAR', 'DESIGNED · BUILT · TESTED': 'DIRANCANG · DIBANGUN · DIUJI',
    'DISCOVERY BOARD': 'PAPAN EKSPLORASI', 'Start with the': 'Mulai dengan', 'right question.': 'pertanyaan yang tepat.', '01 / PROBLEM': '01 / MASALAH', 'What needs to work better?': 'Apa yang perlu diperbaiki?', '02 / PEOPLE': '02 / PENGGUNA', 'Who will use the solution?': 'Siapa yang akan menggunakan solusi?', '03 / OUTCOME': '03 / HASIL', 'A clear, useful workflow': 'Alur kerja yang jelas dan bermanfaat', 'DISCOVER': 'TELUSURI', 'DEFINE': 'RUMUSKAN', 'DESIGN': 'RANCANG', 'FEATURED BUILD': 'PRODUK UNGGULAN', 'PRODUCT PREVIEW': 'PRATINJAU PRODUK', 'BUSINESS OPERATIONS PWA': 'PWA OPERASIONAL BISNIS',
    'DRAG TO COMPARE': 'GESER UNTUK MEMBANDINGKAN', 'IDEA ↔ PRODUCT': 'IDE ↔ PRODUK', 'Compare the idea and finished product': 'Bandingkan ide dan produk akhir',
    '02 / BEHIND THE BUILDS': '02 / DI BALIK PRODUK', 'NOT JUST CODE.': 'BUKAN SEKADAR KODE.', 'A WAY TO': 'SEBUAH CARA UNTUK', 'SOLVE.': 'MENYELESAIKAN MASALAH.',
    'I’m Firgi Ahmad, a Software Engineer & Tech Builder interested in turning practical problems into useful digital products. I enjoy working across product thinking, backend systems, interfaces, and the infrastructure that keeps applications running.': 'Saya Firgi Ahmad, Software Engineer & Tech Builder yang tertarik mengubah masalah praktis menjadi produk digital yang bermanfaat. Saya senang mengerjakan pengembangan produk, sistem backend, antarmuka, dan infrastruktur yang menjaga aplikasi tetap berjalan.',
    'EDUCATION & TOOLKIT': 'PENDIDIKAN & PERANGKAT TEKNOLOGI', 'EDUCATION': 'PENDIDIKAN', 'Information technology and software development studies.': 'Studi teknologi informasi dan pengembangan perangkat lunak.',
    'TECHNICAL TOOLKIT': 'KEAHLIAN TEKNIS', 'BACKEND': 'BACKEND', 'DATABASE': 'DATABASE', 'AI': 'AI', 'FROM IDEA TO DELIVERY': 'DARI IDE HINGGA PRODUK',
    'UNDERSTAND': 'PAHAMI KEBUTUHAN', 'Start with the actual problem, the people using the product, and the outcome that matters.': 'Mulai dari masalah sebenarnya, orang yang akan menggunakan produk, dan hasil yang ingin dicapai.',
    'DESIGN THE SYSTEM': 'RANCANG SISTEM', 'Shape the workflow, data model, interface, and architecture before adding complexity.': 'Rancang alur kerja, model data, antarmuka, dan arsitektur sebelum menambahkan kompleksitas.',
    'BUILD': 'BANGUN', 'Turn the plan into a working product with reliable logic and a clear user experience.': 'Wujudkan rancangan menjadi produk yang berfungsi dengan logika andal dan pengalaman pengguna yang jelas.',
    'TEST & REFINE': 'UJI & SEMPURNAKAN', 'Check real workflows, fix edge cases, and improve performance and usability.': 'Uji alur kerja nyata, perbaiki berbagai kondisi khusus, serta tingkatkan performa dan kemudahan penggunaan.',
    'SHIP & LEARN': 'RILIS & PELAJARI', 'Deploy, observe how the product is used, and keep improving it through feedback.': 'Lakukan deployment, amati penggunaan produk, dan terus tingkatkan kualitasnya melalui masukan.',
    'Build things': 'Bangun sesuatu', 'that are ': 'yang ', 'useful,': 'bermanfaat,', 'reliable, and': 'andal, dan', 'worth using.': 'layak digunakan.', 'THINK CLEARLY.': 'BERPIKIR JERNIH.', 'BUILD WITH PURPOSE.': 'MEMBANGUN DENGAN TUJUAN.',
    '03 / THE JOURNEY': '03 / PERJALANAN', 'LEARNING BY BUILDING': 'BELAJAR DENGAN MEMBANGUN', 'GITHUB PROFILE': 'PROFIL GITHUB', 'PROJECT 01': 'PROYEK 01', 'PROJECT 02': 'PROYEK 02', 'PROJECT 03': 'PROYEK 03',
    'A FEW AREAS I EXPLORE': 'BEBERAPA BIDANG YANG SAYA JELAJAHI', 'PRODUCTS.': 'PRODUK.', 'SYSTEMS.': 'SISTEM.', 'POSSIBILITIES.': 'PELUANG.', 'Product engineering': 'Rekayasa produk', 'From requirements to release': 'Dari kebutuhan hingga rilis',
    'Business systems': 'Sistem bisnis', 'Workflows, records and reporting': 'Alur kerja, pencatatan, dan pelaporan', 'Computer vision': 'Computer vision', 'Face verification and image processing': 'Verifikasi wajah dan pemrosesan citra',
    '04 / YOUR NEXT IDEA': '04 / IDE BERIKUTNYA', 'LET’S BUILD': 'MARI BANGUN', 'SOMETHING': 'SESUATU',
    'Have a product idea, a technical challenge, or an opportunity to collaborate? Let’s start with the problem.': 'Punya ide produk, tantangan teknis, atau peluang kolaborasi? Mari mulai dari masalah yang ingin diselesaikan.',
    'CONNECT ON GITHUB': 'TERHUBUNG DI GITHUB', 'PORTFOLIO': 'PORTOFOLIO', 'Start a project conversation': 'Mulai percakapan proyek', 'Your name': 'Nama Anda', 'Project topic': 'Topik proyek', 'Tell me about it': 'Ceritakan proyeknya',
    'Name or organization': 'Nama atau organisasi', 'Software / Web Application': 'Software / Aplikasi Web', 'Business Workflow': 'Alur kerja bisnis', 'Dashboard / Analytics': 'Dashboard / Analitik', 'AI / Automation': 'AI / Otomatisasi', 'Technical Collaboration': 'Kolaborasi teknis', 'Other': 'Lainnya',
    'Share the problem, goal, and what you have in mind…': 'Ceritakan masalah, tujuan, dan gambaran solusi yang diinginkan…', 'Copy project brief': 'Salin ringkasan proyek',
    'Brief copied. Open GitHub or your preferred contact channel and paste it into your message.': 'Ringkasan proyek berhasil disalin. Buka GitHub atau kanal kontak pilihan Anda, lalu tempelkan pesan tersebut.',
    'Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.': 'Ringkasan proyek tetap di browser ini dan disalin ke clipboard; pesan tidak dikirim secara otomatis.',
    'Copy this project brief and send it through your preferred contact channel:': 'Salin ringkasan proyek ini dan kirim melalui kanal kontak pilihan Anda:',
    'Open project': 'Buka proyek', 'Close project': 'Tutup proyek', 'Loading project video…': 'Memuat video proyek…', 'Preview could not be loaded.': 'Pratinjau tidak dapat dimuat.', 'Open source': 'Buka sumber',
    'Open project ↗': 'Buka proyek ↗', 'Preview image and public demo are not supplied. Open the source repository to explore the project.': 'Gambar pratinjau dan demo publik belum tersedia. Buka repositori sumber untuk melihat detail proyek.',
    'Project preview not provided': 'Pratinjau proyek belum tersedia', 'Project preview not provided.': 'Pratinjau proyek belum tersedia.', 'Selected Work': 'Karya Pilihan'
    , 'Academic attendance · Face verification prototype / 2026': 'Presensi akademik · Prototipe verifikasi wajah / 2026'
    , 'A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together role-based dashboards for administrators, lecturers, and students, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reporting, and PDF/Excel exports.': 'Prototipe sistem informasi presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, rekap kehadiran, serta ekspor PDF/Excel.'
    , 'Face enrollment uses guided camera samples, while attendance verification checks the face profile, session token, enrollment status, time window, and duplicate attendance. Blink/head-movement checks are basic liveness safeguards, not production-grade anti-spoofing. The prototype is not connected to the university’s official academic system.': 'Pendaftaran wajah menggunakan panduan sampel kamera, sedangkan verifikasi presensi memeriksa profil wajah, token sesi, status enrolmen, batas waktu, dan presensi ganda. Pemeriksaan kedipan/gerakan kepala merupakan perlindungan liveness dasar, bukan anti-spoofing tingkat produksi. Prototipe ini belum terhubung ke sistem akademik resmi universitas.'
    , 'Academic attendance web application': 'Aplikasi presensi akademik berbasis web'
    , 'Attendance UTI': 'Attendance UTI'
    , 'A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together Admin, Lecturer, and Student dashboards, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reports, and PDF/Excel exports. Face liveness checks are basic prototype safeguards, and the application is not connected to the university’s official academic system.': 'Prototipe presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Sistem ini menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal mata kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel. Pemeriksaan liveness wajah masih berupa perlindungan dasar pada tahap prototipe, dan aplikasi belum terhubung ke sistem akademik resmi universitas.'
    , 'A professional internal PWA for motorcycle business operations. It brings inventory, purchase capital, service expenses, cash flow, savings, and business performance into one workspace.': 'PWA internal profesional untuk operasional bisnis jual-beli motor. Menggabungkan inventaris, modal pembelian, biaya servis, arus kas, tabungan, dan kinerja usaha dalam satu ruang kerja.'
    , 'Product engineering · Full-stack application / 2026': 'Rekayasa produk · Aplikasi full-stack / 2026'
    , 'A personal finance dashboard concept focused on organizing financial information, tracking progress, and making long-term financial data easier to understand.': 'Proyek dashboard keuangan pribadi yang berfokus pada pengelolaan informasi keuangan, pemantauan perkembangan, dan penyajian data jangka panjang agar lebih mudah dipahami.'
    , 'Product development · Finance dashboard / 2026': 'Pengembangan produk · Dashboard keuangan / 2026'
    , 'Project preview and public demo link have not been supplied yet.': 'Gambar pratinjau dan demo publik belum tersedia.'
    , 'No projects match “': 'Tidak ada proyek yang cocok dengan “'
    , ' / PROJECT': ' / PROYEK'
    , 'A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together Admin, Lecturer, and Student dashboards, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reports, and PDF/Excel exports. Face liveness checks are basic prototype safeguards, and the application is not connected to the university’s official academic system.': 'Prototipe presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Sistem ini menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal mata kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel. Pemeriksaan liveness wajah masih berupa perlindungan dasar pada tahap prototipe, dan aplikasi belum terhubung ke sistem akademik resmi universitas.'
    , 'Academic attendance web application': 'Aplikasi presensi akademik berbasis web'
    , 'COMPUTER VISION': 'VISI KOMPUTER'
    , 'Academic attendance · Face verification prototype': 'Presensi akademik · Prototipe verifikasi wajah'
    , 'Professional portrait of Firgi Ahmad': 'Potret profesional Firgi Ahmad'
    , 'PROJECT OR TECHNOLOGY…': 'NAMA PROYEK ATAU TEKNOLOGI…'
    , 'Project preview and public demo link have not been supplied yet.': 'Gambar pratinjau dan demo publik belum tersedia.'

    , 'PRODUCT / PROJECT': 'PRODUK / PROYEK'
    , 'FINANCE / PROJECT': 'KEUANGAN / PROYEK'
    , 'EDUCATION / PROJECT': 'PENDIDIKAN / PROYEK'
    , 'FINANCE': 'KEUANGAN'
    , 'PROJECT': 'PROYEK'
    , 'Motorcycle business management PWA': 'PWA manajemen bisnis motor'
    , 'An internal business workspace for inventory, purchase capital, operating expenses, cash flow, savings, and business reporting. The work spans application features, database migrations, role-based access, testing, and deployment.': 'Ruang kerja internal untuk mengelola inventaris, modal pembelian, biaya operasional, arus kas, tabungan, dan laporan usaha. Pengembangan mencakup fitur aplikasi, migrasi database, hak akses berbasis peran, pengujian, dan deployment.'
    , 'Personal finance dashboard': 'Dashboard keuangan pribadi'
    , 'A personal finance dashboard project exploring how financial information can be organized into a useful, readable workspace for long-term tracking.': 'Proyek dashboard keuangan pribadi yang mengeksplorasi cara mengelola informasi keuangan dalam ruang kerja yang mudah dibaca dan digunakan untuk pemantauan jangka panjang.'
    , 'Product engineering · Full-stack application': 'Rekayasa produk · Aplikasi full-stack'
    , 'Product development · Finance dashboard': 'Pengembangan produk · Dashboard keuangan'
    , 'FEATURED PROJECTS': 'PROYEK PILIHAN'
    , '01 / THE JOURNEY': '01 / PERJALANAN'
    , 'PROJECT 01': 'PROYEK 01'
    , 'PROJECT 02': 'PROYEK 02'
    , 'PROJECT 03': 'PROYEK 03'
    , 'FROM IDEA TO DELIVERY': 'DARI IDE HINGGA PRODUK'
    , 'TOOLS I WORK WITH': 'TEKNOLOGI YANG SAYA GUNAKAN'
    , 'THE BUILDING BLOCKS.': 'FONDASI PENGEMBANGAN.'
    , 'A FEW AREAS I EXPLORE': 'BEBERAPA BIDANG YANG SAYA JELAJAHI'
    , 'A FEW MILESTONES': 'BEBERAPA PENCAPAIAN PERJALANAN'
    , 'Start a project conversation': 'Mulai percakapan proyek'
    , 'Project topic': 'Topik proyek'
    , 'Software / Web Application': 'Software / Aplikasi Web'
    , 'Business Workflow': 'Alur kerja bisnis'
    , 'Dashboard / Analytics': 'Dashboard / Analitik'
    , 'AI / Automation': 'AI / Otomatisasi'
    , 'Technical Collaboration': 'Kolaborasi teknis'
    , 'Other': 'Lainnya'
    , 'Copy project brief': 'Salin ringkasan proyek'
    , 'Brief copied. Open GitHub or your preferred contact channel and paste it into your message.': 'Ringkasan proyek berhasil disalin. Buka GitHub atau kanal kontak pilihan Anda, lalu tempelkan pesan tersebut.'
    , 'Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.': 'Ringkasan proyek tetap di browser ini dan disalin ke clipboard; pesan tidak dikirim secara otomatis.'
    , 'Project preview and public demo link have not been supplied yet.': 'Gambar pratinjau dan demo publik belum tersedia.'

    , 'Focus': 'Minat'
    , 'Approach': 'Pendekatan'
    , 'INFORMATICS STUDENT': 'MAHASISWA INFORMATIKA'
    , 'SOFTWARE ENGINEERING · TECH BUILDER': 'REKAYASA PERANGKAT LUNAK · TECH BUILDER'
    , 'An Informatics student at Universitas Teknokrat Indonesia, interested in software engineering, full-stack development, and turning real-world needs into useful digital products — from the first idea to a working solution.': 'Mahasiswa Informatika di Universitas Teknokrat Indonesia yang tertarik pada rekayasa perangkat lunak, pengembangan full-stack, dan mengubah kebutuhan nyata menjadi produk digital yang bermanfaat — dari ide awal hingga solusi yang dapat digunakan.'
    , 'UNIVERSITAS TEKNOKRAT INDONESIA · INFORMATICS': 'UNIVERSITAS TEKNOKRAT INDONESIA · INFORMATIKA'
    , 'INFORMATICS · UNIVERSITAS TEKNOKRAT INDONESIA': 'INFORMATIKA · UNIVERSITAS TEKNOKRAT INDONESIA'
    , 'SELECTED': 'PILIHAN'
    , 'PROJECTS': 'PROYEK'
    , 'INFORMATICS': 'INFORMATIKA'
    , 'STUDENT': 'MAHASISWA'
    , 'AREAS OF INTEREST': 'BIDANG YANG DIMINATI'
    , 'CURIOUS BY': 'SELALU INGIN TAHU'
    , 'DESIGN.': 'DENGAN TERARAH.'
    , 'LEARN': 'BELAJAR'
    , 'BY BUILDING': 'DENGAN MEMBANGUN'
    , 'My interests sit where practical problem-solving, thoughtful engineering, and useful digital products meet.': 'Minat saya berada pada pertemuan antara pemecahan masalah praktis, rekayasa yang terencana, dan produk digital yang bermanfaat.'
    , 'ENGINEERING FOCUS': 'FOKUS REKAYASA'
    , 'WHAT I EXPLORE': 'BIDANG YANG SAYA JELAJAHI'
    , 'Backend & API Engineering': 'Pengembangan Backend & API'
    , 'Build structured services, integrations, and reliable data flows.': 'Membangun layanan terstruktur, integrasi, dan alur data yang andal.'
    , 'Full-stack Product Development': 'Pengembangan Produk Full-stack'
    , 'Connect clear interfaces, application logic, and databases into a usable product.': 'Menghubungkan antarmuka, logika aplikasi, dan database menjadi produk yang dapat digunakan.'
    , 'Product Thinking & System Design': 'Pemikiran Produk & Perancangan Sistem'
    , 'Translate real workflows into focused requirements and maintainable systems.': 'Menerjemahkan alur kerja nyata menjadi kebutuhan yang terarah dan sistem yang mudah dipelihara.'
    , 'Data & Applied Computer Vision': 'Data & Computer Vision Terapan'
    , 'Explore analytics, face-verification workflows, and technology-assisted experiences.': 'Mengeksplorasi analitik, alur verifikasi wajah, dan pengalaman berbantuan teknologi.'
    , 'PROBLEM-SOLVING · ENGINEERING · PRODUCT': 'PEMECAHAN MASALAH · REKAYASA · PRODUK'
    , 'I start by understanding the real need, then shape the workflow, model the data, build the experience, and test it against how people will actually use it. The four projects below are different outcomes of that same idea-to-product mindset.': 'Saya memulai dengan memahami kebutuhan nyata, lalu merancang alur kerja, memodelkan data, membangun pengalaman pengguna, dan mengujinya sesuai cara orang benar-benar menggunakan produk. Empat proyek berikut merupakan hasil berbeda dari pola pikir yang sama: mengubah ide menjadi produk.'
    , 'DISCOVERY · SYSTEM DESIGN · ENGINEERING · ITERATION': 'PENELUSURAN · DESAIN SISTEM · REKAYASA · ITERASI'
    , 'FROM A CLEAR PROBLEM TO A WORKING PRODUCT': 'DARI MASALAH YANG JELAS MENJADI PRODUK YANG BERFUNGSI'
    , 'WISATAKU': 'WISATAKU'
    , '02 / PROFILE & EDUCATION': '02 / PROFIL & PENDIDIKAN'
    , 'THINK IN SYSTEMS.': 'BERPIKIR SECARA SISTEM.'
    , 'BUILD WITH': 'MEMBANGUN DENGAN'
    , 'PURPOSE.': 'TUJUAN.'
    , 'I’m Firgi Ahmad Suryaman, an Informatics student at Universitas Teknokrat Indonesia. My interests center on software engineering, backend and full-stack development, database and API design, and product thinking. I enjoy turning everyday needs into practical digital products — from discovery and system planning to implementation, testing, and refinement.': 'Saya Firgi Ahmad Suryaman, mahasiswa Informatika di Universitas Teknokrat Indonesia. Minat saya berfokus pada rekayasa perangkat lunak, pengembangan backend dan full-stack, perancangan database dan API, serta pemikiran produk. Saya senang mengubah kebutuhan sehari-hari menjadi produk digital yang praktis — mulai dari penelusuran kebutuhan dan perencanaan sistem hingga implementasi, pengujian, dan penyempurnaan.'
    , 'EDUCATION & TECHNICAL TOOLKIT': 'PENDIDIKAN & PERANGKAT TEKNIS'
    , 'AREAS I’M BUILDING IN': 'BIDANG YANG SEDANG SAYA KEMBANGKAN'
    , 'Current student · Informatics study programme.': 'Mahasiswa aktif · Program studi Informatika.'
    , 'FROM IDEA TO DELIVERY': 'DARI IDE HINGGA PRODUK'
    , 'DISCOVER THE PROBLEM': 'TEMUKAN MASALAHNYA'
    , 'Understand the people, friction points, and outcome before choosing a technical solution.': 'Pahami pengguna, hambatan, dan hasil yang diharapkan sebelum memilih solusi teknis.'
    , 'SHAPE THE PRODUCT': 'RANCANG PRODUK'
    , 'Translate the needs into user flows, requirements, data models, and a focused first release.': 'Terjemahkan kebutuhan menjadi alur pengguna, persyaratan, model data, dan rilis awal yang terfokus.'
    , 'ENGINEER THE SYSTEM': 'REKAYASAKAN SISTEM'
    , 'Build the interface, backend logic, integrations, and data layer as one coherent product.': 'Bangun antarmuka, logika backend, integrasi, dan lapisan data sebagai satu produk yang terpadu.'
    , 'TEST & IMPROVE': 'UJI & TINGKATKAN'
    , 'Validate real workflows, handle edge cases, and refine reliability, clarity, and performance.': 'Validasi alur kerja nyata, tangani kondisi khusus, dan tingkatkan keandalan, kejelasan, serta performa.'
    , 'DELIVER & ITERATE': 'RILIS & ITERASIKAN'
    , 'Prepare the product for use, document the work, and improve it through practical feedback.': 'Siapkan produk untuk digunakan, dokumentasikan prosesnya, dan tingkatkan melalui masukan praktis.'
    , 'Good ideas': 'Ide yang baik'
    , 'become ': 'dapat menjadi '
    , 'useful products': 'produk yang bermanfaat'
    , 'when the problem': 'ketika masalahnya'
    , 'is understood.': 'dipahami.'
    , 'DISCOVER CLEARLY.': 'PAHAMI DENGAN JELAS.'
    , 'BUILD WITH PURPOSE.': 'BANGUN DENGAN TUJUAN.'
    , '03 / SELECTED BUILDS': '03 / PROYEK TERPILIH'
    , 'HOW I APPROACH THE WORK': 'CARA SAYA MENGERJAKAN PROYEK'
    , 'CLEAR THINKING.': 'PEMIKIRAN JERNIH.'
    , 'USEFUL': 'BERMANFAAT'
    , 'OUTCOMES.': 'HASIL NYATA.'
    , 'Start with users': 'Mulai dari pengguna'
    , 'Understand the actual workflow': 'Pahami alur kerja sebenarnya'
    , 'Build the foundation': 'Bangun fondasinya'
    , 'Keep data, logic, and access clear': 'Jaga kejelasan data, logika, dan akses'
    , 'Improve with evidence': 'Tingkatkan berdasarkan bukti'
    , 'Test, learn, and refine': 'Uji, pelajari, dan sempurnakan'
    , '04 / YOUR NEXT IDEA': '04 / IDE ANDA BERIKUTNYA'
    , 'Have a product idea, a technical challenge, or an opportunity to collaborate? I’d be glad to hear what you’re building.': 'Punya ide produk, tantangan teknis, atau peluang kolaborasi? Saya senang mendengar hal yang sedang Anda bangun.'
    , 'START A CONVERSATION': 'MULAI PERCAKAPAN'
    , 'EMAIL': 'EMAIL'
    , 'INSTAGRAM': 'INSTAGRAM'
    , 'EDUCATION': 'PENDIDIKAN'
    , 'Universitas Teknokrat Indonesia · Informatics': 'Universitas Teknokrat Indonesia · Informatika'
    , 'FROM IDEA TO PRODUCT · FOUR SELECTED BUILDS.': 'DARI IDE MENJADI PRODUK · EMPAT PROYEK TERPILIH.'
    , 'Tell me about your idea': 'Ceritakan ide Anda'
    , 'Your name': 'Nama Anda'
    , 'Project topic': 'Topik proyek'
    , 'Tell me about it': 'Ceritakan proyeknya'
    , 'Name or organization': 'Nama atau organisasi'
    , 'Share the problem, goal, and what you have in mind…': 'Ceritakan masalah, tujuan, dan gambaran solusi yang Anda inginkan…'
    , 'Copy project brief': 'Salin ringkasan proyek'
    , 'Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.': 'Ringkasan proyek tetap di browser ini dan disalin ke clipboard; pesan tidak dikirim secara otomatis.'
    , 'Brief copied. Open your email or preferred contact channel and paste it into your message.': 'Ringkasan berhasil disalin. Buka email atau kanal kontak pilihan Anda, lalu tempelkan ke pesan.'
    , 'Travel': 'Pariwisata'
    , 'A tourism discovery platform focused on destinations across Lampung. The experience brings destination exploration, search and category filters, destination details, ratings and reviews, and an analytics dashboard into one connected tourism product.': 'Platform penjelajahan wisata yang berfokus pada destinasi di Lampung. Pengalaman ini menggabungkan eksplorasi destinasi, pencarian dan filter kategori, detail destinasi, rating dan ulasan, serta dashboard analitik dalam satu produk pariwisata terpadu.'
    , 'The public project documentation describes three connected components: a NestJS and TypeScript REST API with Prisma and PostgreSQL, a Next.js admin CMS, and an Android application built with React Native Expo. Documented modules include destination and category management, user accounts, favorites, reviews, destination details, and tourism analytics.': 'Dokumentasi proyek publik menjelaskan tiga komponen yang saling terhubung: REST API NestJS dan TypeScript dengan Prisma serta PostgreSQL, CMS admin Next.js, dan aplikasi Android menggunakan React Native Expo. Modul yang didokumentasikan mencakup pengelolaan destinasi dan kategori, akun pengguna, favorit, ulasan, detail destinasi, serta analitik pariwisata.'
    , 'Tourism technology · Web CMS & Android ecosystem': 'Teknologi pariwisata · CMS web & ekosistem Android'
    , 'GitHub source · SaiBumi Explore': 'Sumber GitHub · SaiBumi Explore'
    , 'An internal business-management PWA designed for a used-motorcycle operation. It brings motorcycle inventory, purchase capital, service and operating expenses, cash movement, savings, and business performance into one organized workspace.': 'PWA manajemen bisnis internal untuk operasional jual-beli motor bekas. Aplikasi ini menyatukan inventaris motor, modal pembelian, biaya servis dan operasional, arus kas, tabungan, serta performa usaha dalam satu ruang kerja.'
    , 'A personal finance dashboard that organizes transactions, cash flow, investments, and financial goals. It separates invested principal from current market value and profit/loss so long-term financial progress is easier to understand.': 'Dashboard keuangan pribadi yang mengelola transaksi, arus kas, investasi, dan target keuangan. Modal yang diinvestasikan dipisahkan dari nilai pasar saat ini serta untung/rugi agar perkembangan keuangan jangka panjang lebih mudah dipahami.'
    , 'A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together Admin, Lecturer, and Student dashboards, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reports, and PDF/Excel exports.': 'Prototipe presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Sistem ini menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel.',
    "I’m an Informatics student at Universitas Teknokrat Indonesia with a strong interest in software engineering, backend and full-stack development, API and database design, and product development. I enjoy translating real-world needs into practical digital solutions — from understanding the problem and planning the system to building, testing, and improving the product.": "Saya mahasiswa Program Studi Informatika di Universitas Teknokrat Indonesia yang memiliki ketertarikan kuat pada rekayasa perangkat lunak, pengembangan backend dan full-stack, perancangan API dan database, serta pengembangan produk. Saya senang menerjemahkan kebutuhan nyata menjadi solusi digital yang praktis — mulai dari memahami masalah dan merancang sistem hingga membangun, menguji, dan menyempurnakan produk.",
    "I’m Firgi Ahmad Suryaman, an Informatics student at Universitas Teknokrat Indonesia. My interests include software engineering, backend and full-stack development, API and database design, and product development. I enjoy turning real needs into practical digital solutions through structured problem analysis, system design, implementation, testing, and continuous improvement.": "Saya Firgi Ahmad Suryaman, mahasiswa Program Studi Informatika di Universitas Teknokrat Indonesia. Minat saya mencakup rekayasa perangkat lunak, pengembangan backend dan full-stack, perancangan API dan database, serta pengembangan produk. Saya senang mengubah kebutuhan nyata menjadi solusi digital yang praktis melalui analisis masalah yang terstruktur, perancangan sistem, implementasi, pengujian, dan peningkatan berkelanjutan.",
    "INFORMATICS SINCE": "INFORMATIKA SEJAK",
    "AREAS OF INTEREST": "BIDANG YANG DIMINATI",
    "CURIOUS BY": "RASA INGIN TAHU",
    "DESIGN.": "TERARAH.",
    "My interests sit where practical problem-solving, thoughtful engineering, and useful digital products meet.": "Minat saya berada pada pertemuan antara pemecahan masalah praktis, rekayasa yang terencana, dan produk digital yang bermanfaat.",
    "ENGINEERING FOCUS": "FOKUS REKAYASA",
    "WHAT I EXPLORE": "BIDANG YANG SAYA JELAJAHI",
    "Backend & API Engineering": "Pengembangan Backend & API",
    "Build structured services, integrations, and reliable data flows.": "Membangun layanan terstruktur, integrasi, dan alur data yang andal.",
    "Full-stack Product Development": "Pengembangan Produk Full-stack",
    "Connect clear interfaces, application logic, and databases into a usable product.": "Menghubungkan antarmuka, logika aplikasi, dan database menjadi produk yang dapat digunakan.",
    "Product Thinking & System Design": "Pemikiran Produk & Perancangan Sistem",
    "Translate real workflows into focused requirements and maintainable systems.": "Menerjemahkan alur kerja nyata menjadi kebutuhan yang terarah dan sistem yang mudah dipelihara.",
    "Data & Applied Computer Vision": "Data & Penerapan Computer Vision",
    "Explore analytics, face-verification workflows, and technology-assisted experiences.": "Mengeksplorasi analitik, alur verifikasi wajah, dan pengalaman yang didukung teknologi.",
    "PROBLEM-SOLVING · ENGINEERING · PRODUCT": "PEMECAHAN MASALAH · REKAYASA · PRODUK",
    "A PRACTICAL BUILDING PROCESS": "PROSES PENGEMBANGAN PRODUK",
    "I start by understanding the real need, then shape the workflow, model the data, build the experience, and test it against how people will actually use it. The four projects below are different outcomes of that same idea-to-product mindset.": "Saya memulai dengan memahami kebutuhan nyata, lalu merancang alur kerja, memodelkan data, membangun pengalaman pengguna, dan mengujinya berdasarkan cara orang benar-benar akan menggunakannya. Empat proyek berikut merupakan hasil berbeda dari pola pikir yang sama: mengubah ide menjadi produk.",
    "DISCOVERY · SYSTEM DESIGN · ENGINEERING · ITERATION": "PENELUSURAN KEBUTUHAN · DESAIN SISTEM · REKAYASA · ITERASI",
    "FROM A CLEAR PROBLEM TO A WORKING PRODUCT": "DARI MASALAH YANG JELAS MENJADI PRODUK YANG BERFUNGSI",
    "NEEDS · USERS · REQUIREMENTS": "KEBUTUHAN · PENGGUNA · PERSYARATAN",
    "01 / THE IDEA": "01 / IDE",
    "02 / THE PRODUCT": "02 / PRODUK",
    "DESIGNED · BUILT · TESTED": "DIRANCANG · DIBANGUN · DIUJI",
    "DRAG TO COMPARE": "GESER UNTUK MEMBANDINGKAN",
    "IDEA ↔ PRODUCT": "IDE ↔ PRODUK",
    "02 / PROFILE & EDUCATION": "02 / PROFIL & PENDIDIKAN",
    "THINK IN SYSTEMS.": "BERPIKIR SECARA SISTEM.",
    "BUILD WITH ": "MEMBANGUN DENGAN ",
    "PURPOSE.": "TUJUAN.",
    "EDUCATION & TECHNICAL TOOLKIT": "PENDIDIKAN & KEAHLIAN TEKNIS",
    "Current student · Informatics study programme.": "Mahasiswa aktif · Program Studi Informatika.",
    "AREAS I’M BUILDING IN": "BIDANG YANG SAYA KEMBANGKAN",
    "PRODUCT": "PRODUK",
    "BACKEND": "BACKEND",
    "DATABASE": "DATABASE",
    "COMPUTER VISION": "COMPUTER VISION",
    "FROM IDEA TO DELIVERY": "DARI IDE HINGGA PRODUK",
    "DISCOVER THE PROBLEM": "PAHAMI MASALAH",
    "Understand the people, friction points, and outcome before choosing a technical solution.": "Pahami pengguna, hambatan yang mereka hadapi, dan hasil yang ingin dicapai sebelum menentukan solusi teknis.",
    "SHAPE THE PRODUCT": "RANCANG PRODUK",
    "Translate the needs into user flows, requirements, data models, and a focused first release.": "Terjemahkan kebutuhan menjadi alur pengguna, persyaratan, model data, dan versi awal dengan ruang lingkup yang terarah.",
    "ENGINEER THE SYSTEM": "BANGUN SISTEM",
    "Build the interface, backend logic, integrations, and data layer as one coherent product.": "Bangun antarmuka, logika backend, integrasi, dan lapisan data sebagai satu produk yang saling terhubung.",
    "TEST & IMPROVE": "UJI & TINGKATKAN",
    "Validate real workflows, handle edge cases, and refine reliability, clarity, and performance.": "Validasi alur kerja nyata, tangani kondisi khusus, serta tingkatkan keandalan, kejelasan, dan performa.",
    "DELIVER & ITERATE": "SERAHKAN & KEMBANGKAN",
    "Prepare the product for use, document the work, and improve it through practical feedback.": "Siapkan produk untuk digunakan, dokumentasikan pekerjaan, dan tingkatkan kualitasnya berdasarkan masukan nyata.",
    "Good ideas": "Ide yang baik",
    "useful products": "produk yang bermanfaat",
    "when the problem": "ketika masalahnya",
    "is understood.": "dipahami.",
    "DISCOVER CLEARLY.": "PAHAMI KEBUTUHAN.",
    "BUILD WITH PURPOSE.": "BANGUN DENGAN TUJUAN.",
    "03 / SELECTED BUILDS": "03 / PROYEK TERPILIH",
    "HOW I APPROACH THE WORK": "CARA SAYA MENGERJAKAN PROYEK",
    "CLEAR THINKING.": "PEMIKIRAN JERNIH.",
    "USEFUL": "BERMANFAAT",
    "OUTCOMES.": "HASILNYA.",
    "Start with users": "Mulai dari pengguna",
    "Understand the actual workflow": "Pahami alur kerja sebenarnya",
    "Build the foundation": "Bangun fondasi sistem",
    "Keep data, logic, and access clear": "Jaga data, logika, dan akses tetap terstruktur",
    "Improve with evidence": "Tingkatkan berdasarkan bukti",
    "Test, learn, and refine": "Uji, pelajari, dan sempurnakan",
    "04 / YOUR NEXT IDEA": "04 / IDE BERIKUTNYA",
    "LET’S BUILD": "MARI BANGUN",
    "SOMETHING": "SESUATU",
    "Have a product idea, a technical challenge, or an opportunity to collaborate? I’d be glad to hear what you’re building.": "Memiliki ide produk, tantangan teknis, atau peluang kolaborasi? Saya terbuka untuk mendengar dan membahas apa yang ingin Anda bangun.",
    "START A CONVERSATION": "MULAI PERCAKAPAN",
    "EMAIL": "EMAIL",
    "INSTAGRAM": "INSTAGRAM",
    "GITHUB": "GITHUB",
    "EDUCATION": "PENDIDIKAN",
    "Universitas Teknokrat Indonesia · Informatics": "Universitas Teknokrat Indonesia · Informatika",
    "FROM IDEA TO PRODUCT · FOUR SELECTED BUILDS.": "DARI IDE MENJADI PRODUK · EMPAT PROYEK TERPILIH.",
    "Tell me about your idea": "Ceritakan ide Anda",
    "Your name": "Nama Anda",
    "Project topic": "Topik proyek",
    "Tell me about it": "Ceritakan proyeknya",
    "Name or organization": "Nama atau organisasi",
    "Software / Web Application": "Software / Aplikasi Web",
    "Business Workflow": "Alur kerja bisnis",
    "Dashboard / Analytics": "Dashboard / Analitik",
    "AI / Automation": "AI / Otomatisasi",
    "Technical Collaboration": "Kolaborasi teknis",
    "Other": "Lainnya",
    "Share the problem, goal, and what you have in mind…": "Ceritakan masalah, tujuan, dan gambaran solusi yang Anda inginkan…",
    "Copy project brief": "Salin ringkasan proyek",
    "Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.": "Ringkasan proyek tetap di browser ini dan disalin ke clipboard; pesan tidak dikirim secara otomatis.",
    "Brief copied. Open your email or preferred contact channel and paste it into your message.": "Ringkasan berhasil disalin. Buka email atau kanal kontak pilihan Anda, lalu tempelkan ke pesan.",
    "Focus": "Minat",
    "Approach": "Pendekatan",
    "Travel": "Wisata",
    "TRAVEL / PROJECT": "WISATA / PROYEK",
    "FIRGI AHMAD SURYAMAN": "FIRGI AHMAD SURYAMAN",
    "SOFTWARE ENGINEERING · TECH BUILDER": "REKAYASA PERANGKAT LUNAK · TECH BUILDER",
    "INFORMATICS STUDENT": "MAHASISWA INFORMATIKA",
    "VIEW GITHUB": "LIHAT GITHUB",
    "SKIP TO PROJECTS": "LEWATI KE PROYEK",
    "An internal business-management PWA designed for a used-motorcycle operation. It brings motorcycle inventory, purchase capital, service and operating expenses, cash movement, savings, and business performance into one organized workspace.": "PWA manajemen bisnis internal yang dirancang untuk operasional jual-beli motor bekas. Aplikasi ini menyatukan inventaris motor, modal pembelian, biaya servis dan operasional, arus kas, tabungan, serta performa usaha dalam satu ruang kerja.",
    "The product work includes inventory and sold-status tracking, purchase and service cost records, owner cash outflows, savings accounts, role-based workspace access, monthly business targets, analytics, reporting, and data export/restore workflows.": "Pengembangan produk mencakup pencatatan inventaris dan status terjual, modal pembelian dan biaya servis, pengeluaran kas Owner, rekening tabungan, akses workspace berbasis peran, target usaha bulanan, analitik, laporan, serta alur ekspor dan pemulihan data.",
    "Full-stack product development · Internal business PWA": "Pengembangan produk full-stack · PWA bisnis internal",
    "A personal finance dashboard that organizes transactions, cash flow, investments, and financial goals. It separates invested principal from current market value and profit/loss so long-term financial progress is easier to understand.": "Dashboard keuangan pribadi untuk mengelola transaksi, arus kas, investasi, dan target keuangan. Modal yang diinvestasikan dipisahkan dari nilai pasar saat ini serta untung/rugi agar perkembangan keuangan jangka panjang lebih mudah dipahami.",
    "The project includes a transaction ledger, balance validation, weighted-average cost calculations, market monitoring for SPY and USD/IDR, flexible financial targets, and CSV export. Gold-price snapshots are entered manually from Tring!; the application does not execute trades or connect to a broker account.": "Proyek ini mencakup ledger transaksi, validasi saldo, perhitungan harga pokok rata-rata tertimbang, pemantauan pasar SPY dan USD/IDR, target keuangan fleksibel, serta ekspor CSV. Snapshot harga emas dimasukkan secara manual dari Tring!; aplikasi ini tidak mengeksekusi transaksi atau terhubung ke akun broker.",
    "Personal finance product · Dashboard & analytics": "Produk keuangan pribadi · Dashboard & analitik",
    "A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together Admin, Lecturer, and Student dashboards, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reports, and PDF/Excel exports.": "Prototipe presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Sistem ini menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal mata kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel.",
    "Face enrollment uses guided camera samples. Attendance verification checks face profile matching, session token, approved course enrollment, the session time window, and duplicate attendance. Blink/head-movement checks are basic liveness safeguards, not production-grade anti-spoofing. The prototype is not connected to the university’s official academic system.": "Pendaftaran wajah menggunakan panduan sampel kamera. Verifikasi presensi memeriksa kecocokan profil wajah, token sesi, status pengambilan mata kuliah yang disetujui, batas waktu sesi, dan presensi ganda. Pemeriksaan kedipan/gerakan kepala merupakan perlindungan liveness dasar, bukan anti-spoofing tingkat produksi. Prototipe ini belum terhubung ke sistem akademik resmi universitas.",
    "Academic attendance · Face verification prototype": "Presensi akademik · Prototipe verifikasi wajah",
    "A tourism discovery platform focused on destinations across Lampung. The experience brings destination exploration, search and category filters, destination details, ratings and reviews, and an analytics dashboard into one connected tourism product.": "Platform penjelajahan wisata yang berfokus pada destinasi di Lampung. Pengalaman produk ini menggabungkan eksplorasi destinasi, pencarian dan filter kategori, detail tempat wisata, rating dan ulasan, serta dashboard analitik dalam satu ekosistem pariwisata.",
    "The public project documentation describes three connected components: a NestJS and TypeScript REST API with Prisma and PostgreSQL, a Next.js admin CMS, and an Android application built with React Native Expo. Documented modules include destination and category management, user accounts, favorites, reviews, destination details, and tourism analytics.": "Dokumentasi proyek publik menjelaskan tiga komponen yang saling terhubung: REST API berbasis NestJS dan TypeScript dengan Prisma serta PostgreSQL, CMS admin berbasis Next.js, dan aplikasi Android menggunakan React Native Expo. Modul yang didokumentasikan mencakup pengelolaan destinasi dan kategori, akun pengguna, favorit, ulasan, detail wisata, serta analitik pariwisata.",
    "Tourism technology · Web CMS & Android ecosystem": "Teknologi pariwisata · CMS web & ekosistem Android",
    "GitHub source · SaiBumi Explore": "Sumber GitHub · SaiBumi Explore",
    'BUILD WITH': 'MEMBANGUN DENGAN',
    'SINCE': 'SEJAK',
    'SOFTWARE ENGINEER': 'REKAYASA PERANGKAT LUNAK',
    'SOFTWARE ENGINEERING': 'REKAYASA PERANGKAT LUNAK',
    'TECH BUILDER': 'PEMBANGUN TEKNOLOGI',
    'BUILDING DIGITAL PRODUCTS': 'MEMBANGUN PRODUK DIGITAL',
    'SELECTED BUILDS / 2026': 'PROYEK TERPILIH / 2026',
    'PROJECT': 'PROYEK',
    'PROJECTS': 'PROYEK',
    'PRODUCT BUILDER': 'PENGEMBANG PRODUK',
    'INFORMATICS STUDENT': 'MAHASISWA INFORMATIKA',
    'INFORMATICS': 'INFORMATIKA',
    'STUDENT': 'MAHASISWA',
    'PORTFOLIO': 'PORTOFOLIO',
    'LEARNING BY BUILDING': 'BELAJAR DENGAN MEMBANGUN',
    'GITHUB PROFILE': 'PROFIL GITHUB',
    'HOW I APPROACH THE WORK': 'CARA SAYA MENGERJAKAN PROYEK',
    'LET’S BUILD': 'MARI BANGUN',
    'SOMETHING': 'SESUATU',
    'START A CONVERSATION': 'MULAI PERCAKAPAN',
    'INFORMATICS · UNIVERSITAS TEKNOKRAT INDONESIA': 'INFORMATIKA · UNIVERSITAS TEKNOKRAT INDONESIA',
    'FIRGI AHMAD': 'FIRGI AHMAD',
    'TOOLS I WORK WITH': 'TEKNOLOGI YANG SAYA GUNAKAN',
    'THE BUILDING BLOCKS.': 'FONDASI PENGEMBANGAN.',
    'VIEW ALL PROJECTS': 'LIHAT SEMUA PROYEK',
    'FEATURED PROJECTS': 'PROYEK PILIHAN',
    'THINGS I’VE BUILT': 'PRODUK YANG SAYA BANGUN',
    'EDUCATION & TECHNICAL TOOLKIT': 'PENDIDIKAN & KEAHLIAN TEKNIS',
    'Current student · Informatics study programme.': 'Mahasiswa aktif · Program Studi Informatika.',
    'AREAS I’M BUILDING IN': 'BIDANG YANG SAYA KEMBANGKAN',
    'NO PROJECTS MATCH YOUR SEARCH.': 'TIDAK ADA PROYEK YANG COCOK DENGAN PENCARIAN.',
    'SOFTWARE DEVELOPER': 'PENGEMBANG PERANGKAT LUNAK',
    'Internal motorcycle business PWA': 'PWA operasional bisnis jual-beli motor',
    'A business workspace for motorcycle inventory, purchase capital, service and operating expenses, cash flow, savings, and reporting. The product work covers workflow design, database changes, role-based access, automated tests, analytics, and deployment.': 'Ruang kerja bisnis untuk inventaris motor, modal pembelian, biaya servis dan operasional, arus kas, tabungan, serta pelaporan. Pengembangan produk mencakup perancangan alur kerja, perubahan database, akses berbasis peran, pengujian otomatis, analitik, dan deployment.',
    'Personal finance dashboard': 'Dashboard keuangan pribadi',
    'A finance dashboard focused on transaction records, cash flow, investment tracking, and financial targets. It separates deposited principal from market value and profit/loss, while documenting the limits of its market-data sources and manual gold-price snapshots.': 'Dashboard keuangan yang berfokus pada pencatatan transaksi, arus kas, pemantauan investasi, dan target keuangan. Dashboard ini memisahkan modal yang disetorkan dari nilai pasar dan untung/rugi, serta menjelaskan keterbatasan sumber data pasar dan input snapshot harga emas secara manual.',
    'Academic attendance web prototype': 'Prototipe web presensi akademik',
    'A role-based academic attendance prototype for Admin, Lecturer, and Student workflows. It combines academic schedules, QR/token sessions, guided face enrollment, face verification, attendance reports, and PDF/Excel exports. Its liveness checks are basic safeguards, and it is not connected to the university’s official academic system.': 'Prototipe presensi akademik berbasis peran untuk alur kerja Admin, Dosen, dan Mahasiswa. Sistem ini menggabungkan jadwal akademik, sesi QR/token, pendaftaran wajah terpandu, verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel. Pemeriksaan liveness masih berupa perlindungan dasar dan sistem belum terhubung ke sistem akademik resmi universitas.',
    'Lampung tourism discovery platform': 'Platform eksplorasi wisata Lampung',
    'A tourism product for exploring Lampung destinations through search, category filters, destination information, ratings/reviews, and analytics. Its documented ecosystem includes a NestJS API, a Next.js CMS, and an Android application using React Native Expo.': 'Produk pariwisata untuk menjelajahi destinasi Lampung melalui pencarian, filter kategori, informasi destinasi, rating/ulasan, dan analitik. Ekosistem yang didokumentasikan mencakup API NestJS, CMS Next.js, dan aplikasi Android menggunakan React Native Expo.',
    'PROJECT 04': 'PROYEK 04',
    'Product / 2026': 'Produk / 2026',
    'Finance / 2026': 'Keuangan / 2026',
    'Education / 2026': 'Pendidikan / 2026',
    'Travel / 2026': 'Wisata / 2026',
    'PWA manajemen bisnis internal': 'PWA manajemen bisnis internal',
    'TRAVEL / PROJECT': 'WISATA / PROYEK',
    'WISATAKU': 'WISATAKU',
    'Free CV Builder': 'CV Gratis',
    'Articles': 'Artikel',
    'Articles & Guides': 'Artikel & Panduan',
    'VIEW ALL ARTICLES': 'LIHAT SEMUA ARTIKEL',
    'READ THE GUIDE': 'BACA PANDUAN',
    'CAREER DEVELOPMENT / 2026': 'PENGEMBANGAN KARIER / 2026',
    'CAREER · INFORMATICS': 'KARIER · INFORMATIKA',
    'DEC 13, 2026': '13 DES 2026',
    '8 MIN READ': '8 MENIT BACA',
    'Informatics Student CV Example for IT Internships and Junior Developer Roles': 'Contoh CV Mahasiswa Informatika untuk Magang IT dan Junior Developer',
    'A practical guide to building an Informatics student CV that highlights software projects, technical skills, and GitHub links—even without formal work experience.': 'Panduan menyusun CV mahasiswa Informatika dengan menonjolkan proyek software, skill teknis, dan tautan GitHub meski belum punya pengalaman kerja formal.',
    'FREE CV BUILDER / OPEN TO EVERYONE': 'PEMBUAT CV GRATIS / TERBUKA UNTUK SEMUA',
    'CREATE YOUR CV ONLINE': 'BUAT CV GRATIS ONLINE',
    'BE READY TO APPLY': 'LEBIH SIAP MELAMAR',
    'Create a professional CV for free using pre-filled fresh graduate and professional examples. Choose an ATS-friendly or modern template, switch the interface between Indonesian and English on the same page, preview your A4 document, and export it as a PDF—no registration required.': 'Buat CV profesional secara gratis dengan contoh CV fresh graduate dan profesional yang sudah terisi. Pilih template CV ATS atau desain modern, lalu ganti bahasa halaman ke Indonesia atau English langsung di satu halaman yang sama. Lihat pratinjau A4 dan download PDF tanpa registrasi.',
    'START BUILDING YOUR FREE CV': 'BUAT CV GRATIS SEKARANG',
    'PRE-FILLED FRESH GRADUATE & PROFESSIONAL EXAMPLES': 'CONTOH CV FRESH GRADUATE & PROFESIONAL',
    '4 CV TEMPLATES · ATS CLASSIC & MODERN': '4 TEMPLATE CV · ATS CLASSIC & MODERN',
    'INDONESIAN & ENGLISH INTERFACE': 'BAHASA INDONESIA & ENGLISH',
    'A4 PREVIEW · FREE PDF EXPORT': 'PRATINJAU A4 · DOWNLOAD PDF GRATIS',
    'NO LOGIN · DATA STORED IN YOUR BROWSER': 'TANPA LOGIN · DATA DISIMPAN DI BROWSER',
    'FIRGI AHMAD SURYAMAN': 'FIRGI AHMAD SURYAMAN',
    'FREE PDF & DOCUMENT TOOLS': 'ALAT PDF & DOKUMEN GRATIS',
    'CONVERT DOCUMENTS.': 'KONVERSI DOKUMEN.',
    'KEEP WORKING': 'TETAP PRODUKTIF',
    'Practical file converters for everyday work. Start with PDF and JPG tools that run directly in your browser. More formats are being prepared.': 'Alat konversi file praktis untuk kebutuhan sehari-hari. Mulai dengan konverter PDF dan JPG yang berjalan langsung di browser. Format lainnya sedang disiapkan.',
    'EXPLORE ALL TOOLS': 'JELAJAHI SEMUA ALAT',
    'PDF TO JPG': 'PDF KE JPG',
    'JPG TO PDF': 'JPG KE PDF',
    'PDF TO WORD': 'PDF KE WORD',
    'PDF TO POWERPOINT': 'PDF KE POWERPOINT',
    'PDF TO EXCEL': 'PDF KE EXCEL',
    'WORD TO PDF': 'WORD KE PDF',
    'POWERPOINT TO PDF': 'POWERPOINT KE PDF',
    'EXCEL TO PDF': 'EXCEL KE PDF',
    'Convert every PDF page into high-quality JPG images.': 'Ubah setiap halaman PDF menjadi gambar JPG berkualitas tinggi.',
    'Combine multiple JPG images into one PDF document.': 'Gabungkan beberapa gambar JPG menjadi satu dokumen PDF.',
    'Turn PDF text into an editable Word document.': 'Ubah teks PDF menjadi dokumen Word yang dapat diedit.',
    'Create presentation slides from PDF pages.': 'Buat slide presentasi dari halaman PDF.',
    'Extract tabular information into a spreadsheet.': 'Ekstrak informasi berbentuk tabel ke spreadsheet.',
    'Convert Word documents into shareable PDF files.': 'Konversi dokumen Word menjadi file PDF yang mudah dibagikan.',
    'Export presentation slides as a PDF document.': 'Ekspor slide presentasi sebagai dokumen PDF.',
    'Convert spreadsheet sheets into a PDF document.': 'Konversi lembar spreadsheet menjadi dokumen PDF.',
    'AVAILABLE NOW': 'SUDAH TERSEDIA',
    'IN DEVELOPMENT': 'SEDANG DIKEMBANGKAN',
    'OPEN CONVERTER': 'BUKA KONVERTER',
  };

  const attrs = ['aria-label', 'placeholder', 'title', 'alt'];
  const reverse = Object.fromEntries(Object.entries(enToId).map(([en, id]) => [id, en]));
  const isEnglishRoute = window.location.pathname.startsWith('/en/');
  let language = isEnglishRoute ? 'en' : 'id';
  try { localStorage.setItem('firgi-language', language); } catch {}

  const getMap = () => language === 'id' ? enToId : reverse;
  const preserve = (raw, key, replacement) => raw.replace(key, replacement);

  function translateTree() {
    const map = getMap();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (key && Object.prototype.hasOwnProperty.call(map, key)) {
        node.nodeValue = preserve(raw, key, map[key]);
      }
    }
    root.querySelectorAll('*').forEach(el => {
      attrs.forEach(attr => {
        const raw = el.getAttribute(attr);
        if (!raw) return;
        const key = raw.trim();
        if (Object.prototype.hasOwnProperty.call(map, key)) el.setAttribute(attr, preserve(raw, key, map[key]));
      });
    });
  }

  function updateMeta() {
    document.documentElement.lang = language;
    document.title = language === 'id'
      ? 'Firgi Ahmad | Mahasiswa Informatika & Software Developer'
      : 'Informatics Student & Software Developer | Firgi Ahmad';
    const description = language === 'id'
      ? 'Firgi Ahmad Suryaman, mahasiswa Informatika di Universitas Teknokrat Indonesia. Lihat proyek software, backend, full-stack, dan produk digital.'
      : 'Firgi Ahmad Suryaman is an Informatics student and software developer. Explore projects in backend, full-stack development, and digital products.';
    const meta = document.querySelector('meta[name="description"]');
    const og = document.querySelector('meta[property="og:description"]');
    if (meta) meta.content = description;
    if (og) og.content = description;
  }

  function updateSwitcher() {
    const actions = root.querySelector('.header-actions');
    if (!actions) return;
    let button = actions.querySelector('.language-toggle');
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'language-toggle';
      button.innerHTML = '<span data-lang-option="en">EN</span><i>/</i><span data-lang-option="id">ID</span>';
      const anchor = actions.querySelector('.header-contact, .menu-toggle');
      actions.insertBefore(button, anchor || null);
      button.addEventListener('click', () => {
        const nextLanguage = language === 'en' ? 'id' : 'en';
        try { localStorage.setItem('firgi-language', nextLanguage); } catch {}
        window.location.assign(nextLanguage === 'en' ? '/en/' : '/');
      });
    }
    button.dataset.currentLang = language;
    const label = 'EN / ID';
    if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
    if (button.title !== label) button.title = label;
  }

  function updateLocalizedLinks() {
    const links = language === 'en'
      ? { '/artikel/': '/en/articles/', '/buat-cv-gratis/': '/en/free-cv-builder/', '/alat/': '/tools/', '/alat/pdf-ke-jpg/': '/tools/pdf-to-jpg/', '/alat/jpg-ke-pdf/': '/tools/jpg-to-pdf/' }
      : { '/en/articles/': '/artikel/', '/en/free-cv-builder/': '/buat-cv-gratis/', '/tools/': '/alat/', '/tools/pdf-to-jpg/': '/alat/pdf-ke-jpg/', '/tools/jpg-to-pdf/': '/alat/jpg-ke-pdf/' };
    root.querySelectorAll('a[href]').forEach(anchor => {
      const href = anchor.getAttribute('href');
      if (links[href]) anchor.setAttribute('href', links[href]);
    });
  }

  function applyLanguage() {
    updateMeta();
    translateTree();
    updateLocalizedLinks();
    updateSwitcher();
  }

  applyLanguage();
  const observer = new MutationObserver(() => {
    updateSwitcher();
    translateTree();
    updateLocalizedLinks();
  });
  // Observe only DOM insertions/removals. Watching characterData or attributes here
  // would observe our own translations and create an endless EN/ID mutation loop.
  observer.observe(root, { childList: true, subtree: true });
  // The URL is the source of truth for the rendered language. A preference
  // change in another tab must not mutate this page's canonical language.
})();
