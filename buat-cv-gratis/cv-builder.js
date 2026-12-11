(function () {
  'use strict';

  var STORAGE_KEY = 'firgi_cv_builder_v1';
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
      { role: 'Staf Divisi Acara', company: 'Organisasi Mahasiswa Informatika (Contoh)', period: '2024 – 2025', location: 'Bandar Lampung', bullets: ['Membantu menyusun agenda kegiatan dan koordinasi kebutuhan acara.', 'Berkolaborasi dengan anggota divisi lain untuk memastikan kegiatan berjalan sesuai jadwal.'] }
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
      { role: 'Social Media Intern', company: 'Studio Kreatif Contoh', period: '2022 – 2023', location: 'Jakarta', bullets: ['Membantu penjadwalan konten dan riset tren industri.', 'Menyusun rekap mingguan performa konten untuk evaluasi tim.'] }
    ],
    educations: [
      { school: 'Universitas Contoh Indonesia', degree: 'S1 Ilmu Komunikasi | IPK 3,70/4,00 (Contoh)', period: '2018 – 2022', location: 'Jakarta', note: 'Fokus pembelajaran: komunikasi digital dan strategi media.' }
    ],
    certifications: [
      { name: 'Digital Marketing Fundamentals (Contoh)', issuer: 'Lembaga Pelatihan Contoh', year: '2023' }
    ],
    skills: 'Content Strategy, Social Media, SEO Dasar, Google Analytics, Copywriting, Presentasi, Kolaborasi',
    languages: 'Bahasa Indonesia — Native\nBahasa Inggris — Professional Working Proficiency',
    inputLanguage: 'id', documentLanguage: 'id', demoMode: true
  };

  var SAMPLE_GRADUATE_EN = {
    template: 'ats', fontFamily: 'inter', fontScale: 'standard', accentColor: '#172b45', photo: '',
    name: 'NADIA PUTRI (SAMPLE)', title: 'Junior Software Developer',
    email: 'nadia.putri@example.com', phone: '+62 8xx-xxxx-xxxx', location: 'Bandar Lampung, Indonesia',
    linkedin: 'linkedin.com/in/sample-nadia', website: 'github.com/sample-nadia',
    summary: 'Final-year Informatics student interested in web application development, backend engineering, and database management. Experienced in academic team projects, translating requirements into application features, and performing basic software testing. Seeking an opportunity to grow as a Junior Software Developer.',
    experiences: [
      { role: 'Development Team Member', company: 'Campus Inventory Web App — Academic Project (Sample)', period: '2025', location: 'Bandar Lampung', bullets: ['Built inventory management pages using HTML, CSS, and JavaScript.', 'Helped design database tables and connect forms to data persistence workflows.', 'Tested create, update, and delete workflows with the project team.'] },
      { role: 'Event Division Staff', company: 'Informatics Student Organization (Sample)', period: '2024 – 2025', location: 'Bandar Lampung', bullets: ['Helped prepare event schedules and coordinate event requirements.', 'Collaborated with other divisions to keep activities on schedule.'] }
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
      { role: 'Social Media Intern', company: 'Example Creative Studio', period: '2022 – 2023', location: 'Jakarta', bullets: ['Assisted with content scheduling and industry trend research.', 'Prepared weekly content performance summaries for team reviews.'] }
    ],
    educations: [
      { school: 'Example University of Indonesia', degree: 'B.A. in Communication Studies | GPA 3.70/4.00 (Sample)', period: '2018 – 2022', location: 'Jakarta', note: 'Academic focus: digital communication and media strategy.' }
    ],
    certifications: [
      { name: 'Digital Marketing Fundamentals (Sample)', issuer: 'Example Training Institute', year: '2023' }
    ],
    skills: 'Content Strategy, Social Media, Basic SEO, Google Analytics, Copywriting, Presentations, Collaboration',
    languages: 'Indonesian — Native\nEnglish — Professional Working Proficiency',
    inputLanguage: 'en', documentLanguage: 'en', demoMode: true
  };

  var UI_LANGUAGE_STORAGE_KEY = 'firgi_cv_ui_language_v1';
  function storedInterfaceLanguage() {
    try { return localStorage.getItem(UI_LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'id'; }
    catch (error) { return 'id'; }
  }
  var UI_LANGUAGE = storedInterfaceLanguage();
  var cvData = clone(UI_LANGUAGE === 'en' ? SAMPLE_GRADUATE_EN : SAMPLE_GRADUATE_ID);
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
  function uiText(key) { return UI_TEXT[UI_LANGUAGE][key] || UI_TEXT.id[key] || key; }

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
        cvData = clone(document.documentElement.lang === 'en' ? SAMPLE_GRADUATE_EN : SAMPLE_GRADUATE_ID);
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
    var language = document.documentElement.lang === 'en' ? 'en' : 'id';
    var samples = language === 'en'
      ? { graduate: SAMPLE_GRADUATE_EN, professional: SAMPLE_PROFESSIONAL_EN }
      : { graduate: SAMPLE_GRADUATE_ID, professional: SAMPLE_PROFESSIONAL_ID };
    cvData = clone(samples[which] || samples.graduate);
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
    var info = '<div class="cv-identity"><h1>' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</h1>' +
      (renderData.title ? '<p class="cv-role">' + escapeHtml(renderData.title) + '</p>' : '') +
      '<div class="cv-contact">' + contactLine() + '</div></div>';
    if (centered) return '<header class="cv-header">' + info + '</header>';
    return '<header class="cv-header">' + info + photo + '</header>';
  }
  function renderATS() {
    var experience = itemList(renderData.experiences, 'role', 'company', 'period', null);
    var education = itemList(renderData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-ats"><header class="cv-header"><h1>' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</h1>' +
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
      '<h1>' + escapeHtml(renderData.name || (renderLanguage === 'en' ? 'YOUR FULL NAME' : 'NAMA LENGKAP ANDA')) + '</h1>' +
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
    var language = document.documentElement.lang === 'en' ? 'en' : 'id';
    cvData = clone(DEFAULT_DATA);
    cvData.inputLanguage = language;
    cvData.documentLanguage = language;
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
    loadData();
    renderAll();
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
      cvData.inputLanguage = event.target.value === 'en' ? 'en' : 'id';
      if (cvData.inputLanguage === cvData.documentLanguage) clearTranslationCache();
      else clearTranslationCache();
      saveData();
      renderPreview();
    });
    document.getElementById('document-language').addEventListener('change', function (event) {
      cvData.documentLanguage = event.target.value === 'en' ? 'en' : 'id';
      clearTranslationCache();
      saveData();
      renderPreview();
      if (cvData.documentLanguage !== cvData.inputLanguage) {
        showToast('Klik tombol terjemahkan untuk menyiapkan bahasa dokumen.');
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