/* Offline-ready static preview. Source of truth: src/app.jsx + src/data/projects.json. */
(() => {
  const root = document.getElementById('root');
  if (!root) return;
  const projects = [{"type":"image","title":"MotoLedger","description":"An internal business-management PWA designed for a used-motorcycle operation. It brings motorcycle inventory, purchase capital, service and operating expenses, cash movement, savings, and business performance into one organized workspace.","descriptionId":"PWA manajemen bisnis internal yang dirancang untuk operasional jual-beli motor bekas. Aplikasi ini menyatukan inventaris motor, modal pembelian, biaya servis dan operasional, arus kas, tabungan, serta performa usaha dalam satu ruang kerja.","details":"The product work includes inventory and sold-status tracking, purchase and service cost records, owner cash outflows, savings accounts, role-based workspace access, monthly business targets, analytics, reporting, and data export/restore workflows.","detailsId":"Pengembangan produk mencakup pencatatan inventaris dan status terjual, modal pembelian dan biaya servis, pengeluaran kas Owner, rekening tabungan, akses workspace berbasis peran, target usaha bulanan, analitik, laporan, serta alur ekspor dan pemulihan data.","media":"","role":"Full-stack product development · Internal business PWA","roleId":"Pengembangan produk full-stack · PWA bisnis internal","year":"2026","category":"Product","image":"./Asset/img/projects/motoledger-overview.webp","gallery":["./Asset/img/projects/motoledger-overview.webp","./Asset/img/projects/motoledger-analytics.webp","./Asset/img/projects/motoledger-management.webp"],"stack":["Python","Flask","SQLAlchemy","PostgreSQL","Docker","JavaScript"],"url":"https://github.com/firgiahmadsuryaman/motoledger-professional"},{"type":"image","title":"WealthPilot","description":"A personal finance dashboard that organizes transactions, cash flow, investments, and financial goals. It separates invested principal from current market value and profit/loss so long-term financial progress is easier to understand.","descriptionId":"Dashboard keuangan pribadi untuk mengelola transaksi, arus kas, investasi, dan target keuangan. Modal yang diinvestasikan dipisahkan dari nilai pasar saat ini serta untung/rugi agar perkembangan keuangan jangka panjang lebih mudah dipahami.","details":"The project includes a transaction ledger, balance validation, weighted-average cost calculations, market monitoring for SPY and USD/IDR, flexible financial targets, and CSV export. Gold-price snapshots are entered manually from Tring!; the application does not execute trades or connect to a broker account.","detailsId":"Proyek ini mencakup ledger transaksi, validasi saldo, perhitungan harga pokok rata-rata tertimbang, pemantauan pasar SPY dan USD/IDR, target keuangan fleksibel, serta ekspor CSV. Snapshot harga emas dimasukkan secara manual dari Tring!; aplikasi ini tidak mengeksekusi transaksi atau terhubung ke akun broker.","media":"","role":"Personal finance product · Dashboard & analytics","roleId":"Produk keuangan pribadi · Dashboard & analitik","year":"2026","category":"Finance","image":"./Asset/img/projects/wealthpilot-market-monitor.webp","gallery":["./Asset/img/projects/wealthpilot-market-monitor.webp"],"stack":["Python","FastAPI","SQLite","HTML","CSS","JavaScript"],"url":"https://github.com/firgiahmadsuryaman/wealthpilot-personal-finance-dashboard"},{"type":"image","title":"Attendance UTI","description":"A web-based academic attendance prototype for Universitas Teknokrat Indonesia. It brings together Admin, Lecturer, and Student dashboards, course schedules, QR/token attendance sessions, face enrollment and verification, attendance reports, and PDF/Excel exports.","descriptionId":"Prototipe presensi akademik berbasis web untuk Universitas Teknokrat Indonesia. Sistem ini menggabungkan dashboard Admin, Dosen, dan Mahasiswa, jadwal mata kuliah, sesi presensi QR/token, pendaftaran dan verifikasi wajah, laporan kehadiran, serta ekspor PDF/Excel.","details":"Face enrollment uses guided camera samples. Attendance verification checks face profile matching, session token, approved course enrollment, the session time window, and duplicate attendance. Blink/head-movement checks are basic liveness safeguards, not production-grade anti-spoofing. The prototype is not connected to the university’s official academic system.","detailsId":"Pendaftaran wajah menggunakan panduan sampel kamera. Verifikasi presensi memeriksa kecocokan profil wajah, token sesi, status pengambilan mata kuliah yang disetujui, batas waktu sesi, dan presensi ganda. Pemeriksaan kedipan/gerakan kepala merupakan perlindungan liveness dasar, bukan anti-spoofing tingkat produksi. Prototipe ini belum terhubung ke sistem akademik resmi universitas.","media":"","role":"Academic attendance · Face verification prototype","roleId":"Presensi akademik · Prototipe verifikasi wajah","year":"2026","category":"Education","image":"./Asset/img/projects/attendance-admin.webp","gallery":["./Asset/img/projects/attendance-admin.webp","./Asset/img/projects/attendance-login.webp","./Asset/img/projects/attendance-programs.webp"],"stack":["Python","Flask","SQLAlchemy","MySQL / SQLite","OpenCV","MediaPipe"],"url":"https://github.com/firgiahmadsuryaman/smart-attendance-uti"},{"type":"image","title":"WisataKu","subtitle":"Lampung Tourism Platform","description":"A tourism discovery platform focused on destinations across Lampung. The experience brings destination exploration, search and category filters, destination details, ratings and reviews, and an analytics dashboard into one connected tourism product.","descriptionId":"Platform penjelajahan wisata yang berfokus pada destinasi di Lampung. Pengalaman produk ini menggabungkan eksplorasi destinasi, pencarian dan filter kategori, detail tempat wisata, rating dan ulasan, serta dashboard analitik dalam satu ekosistem pariwisata.","details":"The public project documentation describes three connected components: a NestJS and TypeScript REST API with Prisma and PostgreSQL, a Next.js admin CMS, and an Android application built with React Native Expo. Documented modules include destination and category management, user accounts, favorites, reviews, destination details, and tourism analytics.","detailsId":"Dokumentasi proyek publik menjelaskan tiga komponen yang saling terhubung: REST API berbasis NestJS dan TypeScript dengan Prisma serta PostgreSQL, CMS admin berbasis Next.js, dan aplikasi Android menggunakan React Native Expo. Modul yang didokumentasikan mencakup pengelolaan destinasi dan kategori, akun pengguna, favorit, ulasan, detail wisata, serta analitik pariwisata.","media":"","role":"Tourism technology · Web CMS & Android ecosystem","roleId":"Teknologi pariwisata · CMS web & ekosistem Android","year":"2026","category":"Travel","image":"./Asset/img/projects/wisataku-home.webp","gallery":["./Asset/img/projects/wisataku-home.webp","./Asset/img/projects/wisataku-explore.webp","./Asset/img/projects/wisataku-analytics.webp"],"stack":["NestJS","TypeScript","Prisma","PostgreSQL","Next.js","React Native Expo"],"url":"https://github.com/firgiahmadsuryaman/SaiBumi-Explore","sourceLabel":"GitHub source · SaiBumi Explore"}];
  const skills = ['Python','Flask','FastAPI','JavaScript','TypeScript','SQL','SQLite','MySQL','PostgreSQL','NestJS','Next.js','React Native','Prisma','Docker','Git','OpenCV','MediaPipe'];
  const categories = ['All','Product','Finance','Education','Travel'];
  const journey = [
    ['MotoLedger','Internal motorcycle business PWA','A business workspace for motorcycle inventory, purchase capital, service and operating expenses, cash flow, savings, and reporting. The product work covers workflow design, database changes, role-based access, automated tests, analytics, and deployment.'],
    ['WealthPilot','Personal finance dashboard','A finance dashboard focused on transaction records, cash flow, investment tracking, and financial targets. It separates deposited principal from market value and profit/loss, while documenting the limits of its market-data sources and manual gold-price snapshots.'],
    ['Attendance UTI','Academic attendance web prototype','A role-based academic attendance prototype for Admin, Lecturer, and Student workflows. It combines academic schedules, QR/token sessions, guided face enrollment, face verification, attendance reports, and PDF/Excel exports. Its liveness checks are basic safeguards, and it is not connected to the university’s official academic system.'],
    ['WisataKu','Lampung tourism discovery platform','A tourism product for exploring Lampung destinations through search, category filters, destination information, ratings/reviews, and analytics. Its documented ecosystem includes a NestJS API, a Next.js CMS, and an Android application using React Native Expo.']
  ];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const iconArrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const projectCard = (p,i) => `<article class="project-card reveal"><button class="project-open" data-project="${esc(p.title)}" aria-label="Open ${esc(p.title)}"><div class="project-picture"><span class="media-image loaded"><img src="${esc(p.image)}" alt="${esc(p.title)} project screenshot" loading="lazy" width="960" height="600"></span></div><span class="project-type">${esc(p.category.toUpperCase())} / PROJECT</span><span class="project-hover">${iconArrow}</span><span class="project-frame" aria-hidden="true"></span></button><button class="project-caption" data-project="${esc(p.title)}"><span class="project-number display">0${i+1}</span><span><h3>${esc(p.title)}</h3><span class="project-category">${esc(p.role)} / ${esc(p.year)}</span></span>${iconArrow}</button></article>`;
  root.innerHTML = `
    <a class="skip-link" href="#portfolio">Skip to projects</a>
    <div class="reading-progress" id="reading-progress"></div>
    <header class="site-header">
      <a class="wordmark" href="#home" aria-label="Firgi Ahmad Suryaman, home">FIRGI<span>®</span></a>
      <nav class="desktop-nav" aria-label="Main navigation">${[['portfolio','Projects'],['focus','Focus'],['approach','Approach'],['about','About'],['journey','Journey'],['contact','Contact']].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
      <div class="header-actions"><button class="motion-toggle" id="motion-toggle" aria-label="Pause animations"><span id="motion-icon">Ⅱ</span><span id="motion-label">Motion on</span></button><a class="header-contact" href="#contact">Let’s talk ↗</a><button class="menu-toggle icon-button" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button></div>
      <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">${[['home','Home'],['portfolio','Projects'],['focus','Focus'],['approach','Approach'],['about','About'],['journey','Journey'],['contact','Contact']].map(([id,label],i)=>`<a href="#${id}"><span>0${i+1}</span>${label}<b>↗</b></a>`).join('')}</nav>
    </header>
    <main>
      <section id="home" class="hero">
        <div class="hero-top"><span>INFORMATICS STUDENT<br><span class="muted">SOFTWARE DEVELOPER</span></span><span class="availability"><i></i>BUILDING DIGITAL PRODUCTS</span></div>
        <div class="hero-title display" aria-hidden="true">PORTFOLIO</div>
        <div class="hero-layout">
          <div class="hero-intro reveal"><p class="handwriting">Hello, I’m</p><h1 class="display">FIRGI<span>.</span><span class="sr-only"> Ahmad Suryaman</span></h1><p class="hero-fullname">FIRGI AHMAD SURYAMAN</p><p class="hero-role">INFORMATICS STUDENT<br>SOFTWARE ENGINEERING · TECH BUILDER</p><p class="hero-description">I’m an Informatics student at Universitas Teknokrat Indonesia with a strong interest in software engineering, backend and full-stack development, API and database design, and product development. I enjoy translating real-world needs into practical digital solutions — from understanding the problem and planning the system to building, testing, and improving the product.</p><a href="#portfolio" class="primary-link">Explore my work <span>↓</span></a><span class="hero-location">◎ UNIVERSITAS TEKNOKRAT INDONESIA · INFORMATICS</span></div>
          <div class="hero-portrait reveal"><div class="hero-portrait-frame"><img class="hero-profile-image" src="./Asset/img/firgi-portrait.webp" alt="Professional portrait of Firgi Ahmad Suryaman" width="1254" height="1254" fetchpriority="high"><span class="portrait-light" aria-hidden="true"></span><div class="portrait-caption"><span>FIRGI AHMAD SURYAMAN</span><small>INFORMATICS · UNIVERSITAS TEKNOKRAT INDONESIA</small></div></div><div class="portrait-chip"><span class="portrait-chip-dot"></span> PRODUCT BUILDER <span> / 2026</span></div></div>
          <div class="hero-side reveal"><div class="hero-manifesto"><span class="crosshair">✳</span><p>Think clearly.<br>Build deliberately.</p></div><div class="hero-stats"><div><span class="display">04</span><p>SELECTED<br>PROJECTS</p></div><div><span class="display">2023</span><p>INFORMATICS<br>SINCE</p></div><div class="hero-award-stat"><span class="display">∞</span><p>ALWAYS<br>LEARNING</p></div><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer">⌘ <span>VIEW GITHUB</span></a></div></div>
        </div>
        <div class="hero-bottom"><a class="reel-button" href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><span class="play-circle">↗</span>EXPLORE SOURCE<span class="muted">GITHUB</span></a><span class="hero-scroll">SCROLL TO DISCOVER ↓</span><span class="edition">SELECTED BUILDS / 2026</span></div>
      </section>
      <section id="portfolio" class="portfolio section-wrap">
        <div class="section-heading"><div><span class="eyebrow">01 / SELECTED WORK</span><h2>THINGS I’VE BUILT<span class="accent">.</span></h2></div><button class="text-link" id="all-projects">VIEW ALL PROJECTS →</button></div>
        <div class="portfolio-toolbar"><div class="filters" id="filters" role="group" aria-label="Project category">${categories.map((c,i)=>`<button data-category="${c}" class="${i===0?'selected':''}" aria-pressed="${i===0}">${c}${i===0?'<span class="filter-line"></span>':''}</button>`).join('')}</div><label class="search-box">⌕ <span>Search</span><input id="project-search" type="search" placeholder="Project or technology…" aria-label="Search projects"></label></div>
        <div class="project-grid" id="project-grid">${projects.map(projectCard).join('')}</div><div class="empty-state" id="empty-state" hidden><p>No projects match your search.</p><button class="text-link" id="reset-search">Reset search ×</button></div><div class="load-more" id="load-more" hidden><button class="outline-button">Load more projects +</button><span></span></div>
        <div class="brand-section"><div class="brand-heading"><p>TOOLS I WORK WITH<br><strong>THE BUILDING BLOCKS.</strong></p><div><button class="icon-button" id="rail-pause" aria-label="Pause technology rail">Ⅱ</button><button class="icon-button" id="rail-left" aria-label="Previous technologies">‹</button><button class="icon-button" id="rail-right" aria-label="Next technologies">›</button></div></div><div class="brand-viewport" id="brand-viewport" tabindex="0" role="region" aria-label="Technology stack">${[0,1].map(()=>`<div class="brand-set">${skills.map((s,i)=>`<div class="brand-logo"><span class="tech-index">0${(i%9)+1}</span><span>${s}</span></div>`).join('')}</div>`).join('')}</div></div>
      </section>
      <section id="focus" class="recognition section-wrap"><div class="recognition-intro"><span class="eyebrow">AREAS OF INTEREST</span><h2 class="display">CURIOUS BY<br><span class="accent">DESIGN.</span></h2><div class="recognition-mark"><span>✳</span><b>LEARN<br>BY BUILDING</b></div><p>My interests sit where practical problem-solving, thoughtful engineering, and useful digital products meet.</p></div><div class="recognition-list focus-list"><div class="recognition-list-head"><span>ENGINEERING FOCUS</span><span>WHAT I EXPLORE</span></div><article class="focus-row reveal"><span class="award-index">01</span><div><h3>Backend & API Engineering</h3><p>Build structured services, integrations, and reliable data flows.</p></div><b>01</b></article><article class="focus-row reveal"><span class="award-index">02</span><div><h3>Full-stack Product Development</h3><p>Connect clear interfaces, application logic, and databases into a usable product.</p></div><b>02</b></article><article class="focus-row reveal"><span class="award-index">03</span><div><h3>Product Thinking & System Design</h3><p>Translate real workflows into focused requirements and maintainable systems.</p></div><b>03</b></article><article class="focus-row reveal"><span class="award-index">04</span><div><h3>Data & Applied Computer Vision</h3><p>Explore analytics, face-verification workflows, and technology-assisted experiences.</p></div><b>04</b></article><div class="recognition-foot"><span>PROBLEM-SOLVING · ENGINEERING · PRODUCT</span><span>ALWAYS LEARNING</span></div></div></section>
      <section id="approach" class="breakdown section-wrap"><div class="breakdown-copy reveal"><span class="eyebrow">A PRACTICAL BUILDING PROCESS</span><h2 class="display">FROM IDEA.<br><span class="accent">TO PRODUCT.</span></h2><p>I start by understanding the real need, then shape the workflow, model the data, build the experience, and test it against how people will actually use it. The four projects below are different outcomes of that same idea-to-product mindset.</p><span class="breakdown-credit">DISCOVERY · SYSTEM DESIGN · ENGINEERING · ITERATION<br>FROM A CLEAR PROBLEM TO A WORKING PRODUCT</span><div class="product-proof-tags"><span>MOTOLEDGER</span><span>WEALTHPILOT</span><span>ATTENDANCE UTI</span><span>WISATAKU</span></div></div><div class="comparison reveal"><div class="comparison-stage" id="comparison-stage" style="--cut:52%;--idea-center:26%;--product-center:76%;--idea-card-width:42.64%;--product-card-width:39.36%;--idea-scale:0.952;--product-scale:0.948;--idea-opacity:1;--product-opacity:1"><div class="comparison-panel idea-panel"><span class="comparison-label raw-label">01 / THE IDEA</span><div class="idea-board"><div class="idea-board-top"><span><i></i>DISCOVERY BOARD</span><span>01—03</span></div><h3>Start with the<br><em>right question.</em></h3><div class="idea-insights"><div class="idea-insight"><span>01 / PROBLEM</span><strong>What needs to work better?</strong></div><div class="idea-insight"><span>02 / PEOPLE</span><strong>Who will use the solution?</strong></div><div class="idea-insight"><span>03 / OUTCOME</span><strong>A clear, useful workflow</strong></div></div><div class="idea-flow"><span>DISCOVER</span><i></i><span>DEFINE</span><i></i><span>DESIGN</span></div></div><span class="stage-foot">NEEDS · USERS · REQUIREMENTS</span></div><div class="comparison-final"><div class="comparison-panel product-panel"><span class="comparison-label final-label">02 / THE PRODUCT</span><div class="product-showcase"><div class="product-showcase-top"><div><span>FEATURED BUILD</span><strong>MOTOLEDGER</strong></div><span class="product-status"><i></i>PRODUCT PREVIEW</span></div><div class="product-screen"><img src="./Asset/img/projects/motoledger-overview.webp" alt="MotoLedger business management dashboard" loading="lazy"></div><div class="product-showcase-bottom"><span>BUSINESS OPERATIONS PWA</span><span>01 / 04</span></div></div><span class="stage-foot">DESIGNED · BUILT · TESTED</span></div></div><div class="comparison-divider"><span>↔</span></div><input id="comparison-range" aria-label="Compare the idea and finished product" type="range" min="0" max="100" value="52"></div><div class="comparison-caption"><span>DRAG TO COMPARE</span><span id="comparison-ratio">IDEA 52% · PRODUCT 48%</span></div></div></section>
      <section id="about" class="about section-wrap"><div class="about-lead reveal"><div><span class="eyebrow">02 / PROFILE & EDUCATION</span><h2 class="display">THINK IN SYSTEMS.<br>BUILD WITH <span class="accent">PURPOSE.</span></h2></div><p>I’m Firgi Ahmad Suryaman, an Informatics student at Universitas Teknokrat Indonesia. My interests include software engineering, backend and full-stack development, API and database design, and product development. I enjoy turning real needs into practical digital solutions through structured problem analysis, system design, implementation, testing, and continuous improvement.</p></div><div class="studio-grid"><div class="education-panel reveal"><h3 class="panel-heading">EDUCATION & TECHNICAL TOOLKIT</h3><p class="eyebrow accent">EDUCATION</p><div class="education-row"><strong>Universitas Teknokrat Indonesia</strong><span>INFORMATICS</span><p>Current student · Informatics study programme.</p></div><p class="eyebrow accent skills-heading">AREAS I’M BUILDING IN</p><div class="skill-tags">${skills.map(s=>`<span>${s}</span>`).join('')}</div><div class="software-row"><span>PRODUCT</span><span>BACKEND</span><span>DATABASE</span><span>COMPUTER VISION</span></div></div><div class="process-panel"><div class="reveal"><h3 class="panel-heading">FROM IDEA TO DELIVERY</h3></div><div class="process-list"><div class="process-track"><div id="process-progress"></div></div>${[['01','DISCOVER THE PROBLEM','Understand the people, friction points, and outcome before choosing a technical solution.'],['02','SHAPE THE PRODUCT','Translate the needs into user flows, requirements, data models, and a focused first release.'],['03','ENGINEER THE SYSTEM','Build the interface, backend logic, integrations, and data layer as one coherent product.'],['04','TEST & IMPROVE','Validate real workflows, handle edge cases, and refine reliability, clarity, and performance.'],['05','DELIVER & ITERATE','Prepare the product for use, document the work, and improve it through practical feedback.']].map(([n,t,d])=>`<div class="process-row reveal"><span class="process-num display">${n}</span><span class="process-node"></span><div><h4>${t}</h4><p>${d}</p></div></div>`).join('')}</div></div><div class="quote-panel reveal"><span class="quote-mark display">“</span><blockquote>Good ideas<br>become <em>useful products</em><br>when the problem<br>is understood.</blockquote><span class="handwriting">Firgi</span><div class="quote-bottom">DISCOVER CLEARLY.<br>BUILD WITH PURPOSE.<span class="quote-symbol">✳</span></div></div></div></section>
      <section id="journey" class="journey section-wrap"><div class="section-heading reveal"><div><span class="eyebrow">03 / SELECTED BUILDS</span><h2>LEARNING BY BUILDING<span class="accent">.</span></h2></div><a class="text-link" href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer">GITHUB PROFILE ↗</a></div><div class="journey-grid"><div class="experience-list">${journey.map((j,i)=>`<article class="experience-row ${i===0?'is-open':''}"><button data-journey="${i}" aria-expanded="${i===0}" aria-controls="journey-${i}"><span class="experience-date">PROJECT 0${i+1}</span><span><h3>${j[0]}</h3><span class="experience-place">${j[1]}</span></span><b>${i===0?'−':'+'}</b></button><div id="journey-${i}" ${i===0?'':'hidden'}><p>${j[2]}</p></div></article>`).join('')}</div><div class="awards-panel reveal"><p class="eyebrow">HOW I APPROACH THE WORK</p><h3 class="display">CLEAR THINKING.<br><span class="accent">USEFUL</span><br>OUTCOMES.</h3><div class="award-list"><div><span>01</span><span>Start with users<small>Understand the actual workflow</small></span><b>↗</b></div><div><span>02</span><span>Build the foundation<small>Keep data, logic, and access clear</small></span><b>↗</b></div><div><span>03</span><span>Improve with evidence<small>Test, learn, and refine</small></span><b>↗</b></div></div></div></div></section>
      <section id="contact" class="contact section-wrap"><div class="contact-grid"><div class="contact-intro reveal"><span class="eyebrow">04 / YOUR NEXT IDEA</span><h2 class="display">LET’S BUILD<br>SOMETHING<span class="accent">.</span></h2><p>Have a product idea, a technical challenge, or an opportunity to collaborate? I’d be glad to hear what you’re building.</p><a href="mailto:firgiahmad752@gmail.com" class="contact-cta"><span class="round-arrow">↗</span>START A CONVERSATION</a></div><div class="contact-links reveal"><a href="mailto:firgiahmad752@gmail.com"><span class="contact-icon">✉</span><span><small>EMAIL</small>firgiahmad752@gmail.com</span>${iconArrow}</a><a href="https://www.instagram.com/_firgiahmad?jplx=a2tuNHg5MTBndmR5&utm_source=qr" target="_blank" rel="noopener noreferrer"><span class="contact-icon">◎</span><span><small>INSTAGRAM</small>@_firgiahmad</span>${iconArrow}</a><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><span class="contact-icon">⌘</span><span><small>GITHUB</small>firgiahmadsuryaman</span>${iconArrow}</a><a href="https://www.linkedin.com/in/firgi-ahmad-suryaman-37a00328b/" target="_blank" rel="noopener noreferrer"><span class="contact-icon" aria-hidden="true">in</span><span><small>LINKEDIN</small>Firgi Ahmad Suryaman</span>${iconArrow}</a><div><span class="contact-icon">⌂</span><span><small>EDUCATION</small>Universitas Teknokrat Indonesia · Informatics</span></div></div><div class="contact-reel reveal"><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><div class="reel-screen"><span class="reel-screen-top">FIRGI AHMAD<span>SOFTWARE / PRODUCT</span></span><div class="reel-graphic"><b>IDEA →<br><strong>PRODUCT.</strong></b></div><span class="play-circle">↗</span></div><span class="reel-caption">FROM IDEA TO PRODUCT · FOUR SELECTED BUILDS.</span></a></div></div><div class="project-brief"><details><summary>Tell me about your idea <b>＋</b></summary><form id="brief-form"><label>Your name<input name="name" required placeholder="Name or organization" maxlength="100"></label><label>Project topic<select name="type"><option>Software / Web Application</option><option>Business Workflow</option><option>Dashboard / Analytics</option><option>AI / Automation</option><option>Technical Collaboration</option><option>Other</option></select></label><label class="brief-message">Tell me about it<textarea name="message" required rows="3" placeholder="Share the problem, goal, and what you have in mind…" maxlength="3000"></textarea></label><button class="solid-button" type="submit">Copy project brief ↗</button><p class="form-note" id="form-note" role="status">Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.</p></form></details></div></section>
    </main>
    <footer class="footer"><a class="wordmark" href="#home">FIRGI<span>®</span></a><span>© ${new Date().getFullYear()} FIRGI AHMAD SURYAMAN. BUILT WITH PURPOSE.</span><div><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer" aria-label="GitHub">⌘</a><a href="https://www.linkedin.com/in/firgi-ahmad-suryaman-37a00328b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a><a href="#contact" aria-label="Contact">↗</a></div></footer>
    <div id="dialog-root"></div>`;

  // Motion preference, scroll progress, parallax and reveal-on-scroll.
  let motionOn = true;
  try { motionOn = localStorage.getItem('firgi-motion') !== 'off'; } catch {}
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionToggle = document.getElementById('motion-toggle');
  const applyMotion = () => {
    const enabled = motionOn && !reducedQuery.matches;
    document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    document.getElementById('motion-icon').textContent = enabled ? 'Ⅱ' : '▶';
    document.getElementById('motion-label').textContent = `Motion ${enabled ? 'on' : 'off'}`;
    document.querySelectorAll('.reveal').forEach(n => { if (!enabled) n.classList.add('is-visible'); });
  };
  motionToggle.addEventListener('click', () => { motionOn = !motionOn; try { localStorage.setItem('firgi-motion',motionOn?'on':'off'); } catch {} applyMotion(); });
  reducedQuery.addEventListener?.('change', applyMotion);
  applyMotion();
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), {threshold:.12});
    document.querySelectorAll('.reveal').forEach(el => { if (motionOn && !reducedQuery.matches) io.observe(el); else el.classList.add('is-visible'); });
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));

  const sections = [...document.querySelectorAll('main > section[id]')];
  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const headerObserver = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+e.target.id)); }), {rootMargin:'-15% 0px -65% 0px'});
  sections.forEach(section => headerObserver.observe(section));
  const progress = document.getElementById('reading-progress');
  const heroTitle = document.querySelector('.hero-title');
  const portrait = document.querySelector('.hero-portrait');
  const heroIntro = document.querySelector('.hero-intro');
  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      progress.style.transform = `scaleX(${max > 0 ? y/max : 0})`;
      if (motionOn && !reducedQuery.matches) {
        const h = document.querySelector('.hero').offsetHeight;
        const p = Math.min(1,y/Math.max(1,h));
        heroTitle.style.transform = `translateY(${p*125}px)`;
        portrait.style.transform = `translateY(${p*42}px)`;
        heroIntro.style.transform = `translateY(${-p*34}px)`;
        const about = document.getElementById('about').getBoundingClientRect();
        const track = document.getElementById('process-progress');
        track.style.transform = `scaleY(${Math.max(0,Math.min(1,(window.innerHeight-about.top)/(about.height*.8)))})`;
      }
      scrollTick = false;
    });
  }, {passive:true});

  // Mobile navigation.
  const menuBtn = document.getElementById('menu-toggle'), menu = document.getElementById('mobile-menu');
  const closeMenu = () => { menu.style.display='none'; menuBtn.setAttribute('aria-expanded','false'); menuBtn.textContent='☰'; };
  menuBtn.addEventListener('click', () => { const open = menuBtn.getAttribute('aria-expanded') !== 'true'; menuBtn.setAttribute('aria-expanded',String(open)); menuBtn.textContent = open ? '×' : '☰'; menu.style.display = open ? 'flex' : 'none'; });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

  // Project filters, search, featured/all toggle and load more.
  let category='All', query='', expanded=false, limit=9;
  const grid = document.getElementById('project-grid'), empty = document.getElementById('empty-state'), load = document.getElementById('load-more');
  const attachProjectEvents = () => grid.querySelectorAll('[data-project]').forEach(btn => btn.addEventListener('click',()=>openDialog(projects.find(p=>p.title===btn.dataset.project))));
  const renderProjects = () => {
    const filtered = projects.filter(p => (category==='All'||p.category===category) && `${p.title} ${p.category} ${p.role} ${p.description} ${(p.stack||[]).join(' ')}`.toLowerCase().includes(query.toLowerCase()));
    const visible = expanded || category!=='All' || query ? filtered.slice(0,limit) : projects.slice(0,4);
    grid.innerHTML = visible.map((p,i)=>projectCard(p,projects.indexOf(p))).join('');
    empty.hidden = visible.length !== 0;
    load.hidden = !(expanded && filtered.length > limit);
    load.querySelector('span').textContent = `${visible.length} of ${filtered.length} projects`;
    grid.querySelectorAll('.media-image img').forEach(img=>img.addEventListener('error',()=>{img.closest('.media-image')?.classList.add('error')},{once:true}));
    attachProjectEvents();
    if (motionOn && !reducedQuery.matches) grid.querySelectorAll('.project-card').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=`${(i%3)*60}ms`;requestAnimationFrame(()=>el.classList.add('is-visible'))});
  };
  document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{
    category=btn.dataset.category; expanded=true; limit=9;
    document.querySelectorAll('[data-category]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));b.querySelector('.filter-line')?.remove()});
    btn.insertAdjacentHTML('beforeend','<span class="filter-line"></span>'); renderProjects();
  }));
  document.getElementById('project-search').addEventListener('input',e=>{query=e.target.value;expanded=true;limit=9;renderProjects()});
  document.getElementById('all-projects').addEventListener('click',e=>{
    expanded=!expanded;limit=9;
    if(!expanded){category='All';query='';document.getElementById('project-search').value='';document.querySelectorAll('[data-category]').forEach(b=>{const selected=b.dataset.category==='All';b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));b.querySelector('.filter-line')?.remove();if(selected)b.insertAdjacentHTML('beforeend','<span class="filter-line"></span>')});}
    e.currentTarget.textContent=expanded?'FEATURED PROJECTS →':'VIEW ALL PROJECTS →'; renderProjects();
  });
  document.getElementById('reset-search').addEventListener('click',()=>{query='';category='All';expanded=true;document.getElementById('project-search').value='';document.querySelector('[data-category="All"]').click()});
  load.querySelector('button').addEventListener('click',()=>{limit+=9;renderProjects()});

  // Project detail dialog with real screenshots from the uploaded project documentation.
  const dialogRoot = document.getElementById('dialog-root');
  let returnFocus = null;
  function openDialog(project) {
    if(!project) return;
    returnFocus = document.activeElement;
    let galleryIndex = 0;
    const gallery = project.gallery?.length ? project.gallery : [project.image];
    const draw = () => {
      dialogRoot.innerHTML = `<div class="dialog-backdrop"><div class="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabindex="-1"><div class="dialog-heading"><span class="eyebrow">${esc(project.category)} / ${esc(project.year)}</span><button class="icon-button" id="dialog-close" aria-label="Close project">×</button></div><div class="dialog-media still"><span class="media-image loaded"><img src="${esc(gallery[galleryIndex])}" alt="${esc(project.title)} screenshot ${galleryIndex+1}" width="1280" height="720"></span></div>${gallery.length>1?`<div class="project-gallery-controls">${gallery.map((src,i)=>`<button class="${i===galleryIndex?'selected':''}" data-gallery="${i}" aria-label="View screenshot ${i+1}" aria-pressed="${i===galleryIndex}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}<div class="dialog-description"><div><h2 id="dialog-title">${esc(project.title)}</h2><span class="accent">${esc(project.role)}</span><p>${esc(project.description)}</p>${project.details?`<p class="project-detail-note">${esc(project.details)}</p>`:''}<div class="skill-tags dialog-tags">${(project.stack||[]).map(s=>`<span>${esc(s)}</span>`).join('')}</div></div>${project.url?`<a class="outline-button" href="${esc(project.url)}" target="_blank" rel="noopener noreferrer">${esc(project.sourceLabel||'Open project')} ↗</a>`:''}</div></div></div>`;
      dialogRoot.querySelectorAll('[data-gallery]').forEach(btn=>btn.addEventListener('click',()=>{galleryIndex=Number(btn.dataset.gallery);draw()}));
      dialogRoot.querySelector('#dialog-close').addEventListener('click',closeDialog);
      dialogRoot.querySelector('.dialog-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeDialog()});
      dialogRoot.querySelector('.project-dialog').focus();
    };
    document.body.style.overflow='hidden'; draw();
    const key=e=>{if(e.key==='Escape'){closeDialog();window.removeEventListener('keydown',key)}};
    window.addEventListener('keydown',key);
    function closeDialog(){dialogRoot.innerHTML='';document.body.style.overflow='';window.removeEventListener('keydown',key);returnFocus?.focus?.()}
    window.closeProjectDialog = closeDialog;
  }
  function closeDialog(){window.closeProjectDialog?.()}
  attachProjectEvents();

  // Idea-to-product comparison slider.
  const comparisonRange = document.getElementById('comparison-range');
  const comparisonStage = document.getElementById('comparison-stage');
  const comparisonRatio = document.getElementById('comparison-ratio');
  function updateComparison(value) {
    const cut = Math.max(0, Math.min(100, Number(value) || 0));
    const right = 100 - cut;
    const styles = {
      '--cut': `${cut}%`,
      '--idea-center': `${cut / 2}%`,
      '--product-center': `${cut + right / 2}%`,
      '--idea-card-width': `${Math.min(58, cut * 0.82)}%`,
      '--product-card-width': `${Math.min(58, right * 0.82)}%`,
      '--idea-scale': String(0.9 + cut / 100 * 0.1),
      '--product-scale': String(0.9 + right / 100 * 0.1),
      '--idea-opacity': String(Math.max(0, Math.min(1, (cut - 8) / 18))),
      '--product-opacity': String(Math.max(0, Math.min(1, (92 - cut) / 18)))
    };
    Object.entries(styles).forEach(([key, val]) => comparisonStage.style.setProperty(key, val));
    comparisonRange.setAttribute('aria-valuetext', `Idea ${cut} percent, product ${right} percent`);
    if (comparisonRatio) comparisonRatio.textContent = `IDEA ${cut}% · PRODUCT ${right}%`;
  }
  comparisonRange.addEventListener('input', e => updateComparison(e.target.value));
  updateComparison(comparisonRange.value);

  // Experience accordion.
  document.querySelectorAll('[data-journey]').forEach(btn=>btn.addEventListener('click',()=>{
    const index=Number(btn.dataset.journey), panel=document.getElementById(`journey-${index}`), was=btn.getAttribute('aria-expanded')==='true';
    document.querySelectorAll('[data-journey]').forEach(b=>{b.setAttribute('aria-expanded','false');b.parentElement.classList.remove('is-open');b.querySelector('b').textContent='+';document.getElementById(`journey-${b.dataset.journey}`).hidden=true});
    if(!was){btn.setAttribute('aria-expanded','true');btn.parentElement.classList.add('is-open');btn.querySelector('b').textContent='−';panel.hidden=false;}
  }));

  // Technology rail: subtle auto-scroll pauses on hover or user interaction.
  const vp=document.getElementById('brand-viewport'), railPause=document.getElementById('rail-pause');
  let railOn=true,hover=false,last=performance.now();
  railPause.addEventListener('click',()=>{railOn=!railOn;railPause.textContent=railOn?'Ⅱ':'▶';railPause.setAttribute('aria-label',railOn?'Pause technology rail':'Play technology rail')});
  vp.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});vp.addEventListener('pointerleave',()=>hover=false);vp.addEventListener('pointerdown',()=>{railOn=false;railPause.textContent='▶'});
  document.getElementById('rail-left').addEventListener('click',()=>vp.scrollBy({left:-170,behavior:motionOn?'smooth':'instant'}));
  document.getElementById('rail-right').addEventListener('click',()=>vp.scrollBy({left:170,behavior:motionOn?'smooth':'instant'}));
  function animateRail(now){const dt=Math.min(40,now-last);last=now;if(railOn&&motionOn&&!reducedQuery.matches&&!hover&&vp.getBoundingClientRect().bottom>0&&vp.getBoundingClientRect().top<innerHeight){const set=vp.querySelector('.brand-set');if(set&&vp.scrollLeft>=set.getBoundingClientRect().width)vp.scrollLeft=0;else vp.scrollLeft+=dt*.028;}requestAnimationFrame(animateRail)}
  requestAnimationFrame(animateRail);

  // Contact brief is copied locally; no message is sent without the user's action.
  document.getElementById('brief-form').addEventListener('submit',async e=>{
    e.preventDefault();const data=new FormData(e.currentTarget);
    const text=`Hello Firgi,\n\nI'm ${data.get('name')}.\nTopic: ${data.get('type')}\n\n${data.get('message')}`;
    try{await navigator.clipboard.writeText(text);document.getElementById('form-note').textContent='Brief copied. Open your email or preferred contact channel and paste it into your message.';}
    catch{window.prompt('Copy this project brief:',text)}
  });
})();
