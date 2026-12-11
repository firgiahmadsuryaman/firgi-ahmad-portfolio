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
    languages: ''
  };
  var cvData = clone(DEFAULT_DATA);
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
      if (status) status.textContent = 'Tersimpan otomatis di perangkat ini';
    } catch (error) {
      var statusEl = document.getElementById('save-status');
      if (statusEl) statusEl.textContent = 'Penyimpanan browser penuh — hapus foto atau ekspor PDF';
      console.warn('CV local storage could not be saved:', error);
    }
  }
  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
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
    updatePhotoPreview();
  }
  function updatePhotoPreview() {
    var preview = document.getElementById('photo-preview');
    var remove = document.getElementById('remove-photo');
    if (cvData.photo) {
      preview.innerHTML = '<img src="' + cvData.photo + '" alt="Foto profil CV">';
      remove.hidden = false;
    } else {
      preview.textContent = 'FOTO';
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
      container.innerHTML = '<div class="empty-list">Belum ada pengalaman. Anda dapat menambahkan proyek kuliah, organisasi, magang, freelance, atau pekerjaan.</div>';
      return;
    }
    container.innerHTML = cvData.experiences.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>Pengalaman #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="experiences" data-index="' + index + '">Hapus</button></div><div class="form-grid">' +
        field('Peran / posisi / nama proyek', item.role, 'experiences', index, 'role', 'Contoh: Anggota tim pengembang aplikasi', true) +
        field('Perusahaan / organisasi / institusi', item.company, 'experiences', index, 'company', 'Nama organisasi atau tempat kegiatan', true) +
        field('Periode', item.period, 'experiences', index, 'period', 'Jan 2025 – Mar 2025', false) +
        field('Lokasi', item.location, 'experiences', index, 'location', 'Bandar Lampung', false) +
        textAreaField('Kontribusi / pencapaian (satu poin per baris)', (item.bullets || []).join('\n'), 'experiences', index, 'bullets', 'Tuliskan kontribusi yang benar-benar Anda lakukan...') +
        '</div></article>';
    }).join('');
  }
  function renderEducations() {
    var container = document.getElementById('education-list');
    if (!cvData.educations.length) {
      container.innerHTML = '<div class="empty-list">Belum ada pendidikan yang ditambahkan.</div>';
      return;
    }
    container.innerHTML = cvData.educations.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>Pendidikan #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="educations" data-index="' + index + '">Hapus</button></div><div class="form-grid">' +
        field('Institusi pendidikan', item.school, 'educations', index, 'school', 'Nama sekolah / universitas', true) +
        field('Gelar / jurusan / IPK (opsional)', item.degree, 'educations', index, 'degree', 'S1 Informatika, IPK 3.75/4.00', true) +
        field('Periode / tahun lulus', item.period, 'educations', index, 'period', '2023 – 2027', false) +
        field('Kota', item.location, 'educations', index, 'location', 'Bandar Lampung', false) +
        textAreaField('Prestasi atau kegiatan relevan (opsional)', item.note, 'educations', index, 'note', 'Prestasi akademik, organisasi, atau topik tugas akhir...') +
        '</div></article>';
    }).join('');
  }
  function renderCertifications() {
    var container = document.getElementById('certification-list');
    if (!cvData.certifications.length) {
      container.innerHTML = '<div class="empty-list">Belum ada sertifikasi atau pelatihan.</div>';
      return;
    }
    container.innerHTML = cvData.certifications.map(function (item, index) {
      return '<article class="dynamic-card"><div class="dynamic-card-head"><span>Sertifikasi #' + (index + 1) + '</span><button class="remove-item" type="button" data-remove="certifications" data-index="' + index + '">Hapus</button></div><div class="form-grid">' +
        field('Nama sertifikasi / pelatihan', item.name, 'certifications', index, 'name', 'Nama sertifikasi', true) +
        field('Penerbit', item.issuer, 'certifications', index, 'issuer', 'Lembaga penerbit', false) +
        field('Tahun', item.year, 'certifications', index, 'year', '2026', false) +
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
    return [cvData.email, cvData.phone, cvData.location, cvData.linkedin, cvData.website].filter(Boolean).map(escapeHtml).join(' <span aria-hidden="true">·</span> ');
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
    return cvData.summary.trim() ? '<p class="cv-summary">' + escapeHtml(cvData.summary.trim()) + '</p>' : '';
  }
  function skillHtml(chips) {
    var items = String(cvData.skills || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!items.length) return '';
    if (chips) return '<div class="cv-chip-list">' + items.map(function (x) { return '<span class="cv-chip">' + escapeHtml(x) + '</span>'; }).join('') + '</div>';
    return '<p class="cv-summary">' + items.map(escapeHtml).join(' · ') + '</p>';
  }
  function languagesHtml() {
    var lines = String(cvData.languages || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    return lines.length ? '<ul>' + lines.map(function (x) { return '<li>' + escapeHtml(x) + '</li>'; }).join('') + '</ul>' : '';
  }
  function certHtml() {
    return cvData.certifications.map(function (item) {
      if (!item.name) return '';
      return '<div class="cv-item"><div class="cv-item-head"><h3 class="cv-item-title">' + escapeHtml(item.name) + '</h3><span class="cv-item-date">' + escapeHtml(item.year) + '</span></div>' + (item.issuer ? '<p class="cv-item-sub">' + escapeHtml(item.issuer) + '</p>' : '') + '</div>';
    }).join('');
  }
  function headerHtml(showPhoto, centered) {
    var photo = showPhoto && cvData.photo ? '<img class="cv-photo" src="' + cvData.photo + '" alt="Foto profil">' : '';
    var info = '<div class="cv-identity"><h1>' + escapeHtml(cvData.name || 'NAMA LENGKAP ANDA') + '</h1>' +
      (cvData.title ? '<p class="cv-role">' + escapeHtml(cvData.title) + '</p>' : '') +
      '<div class="cv-contact">' + contactLine() + '</div></div>';
    if (centered) return '<header class="cv-header">' + info + '</header>';
    return '<header class="cv-header">' + info + photo + '</header>';
  }
  function renderATS() {
    var experience = itemList(cvData.experiences, 'role', 'company', 'period', null);
    var education = itemList(cvData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-ats"><header class="cv-header"><h1>' + escapeHtml(cvData.name || 'NAMA LENGKAP ANDA') + '</h1>' +
      (cvData.title ? '<p class="cv-role">' + escapeHtml(cvData.title) + '</p>' : '') +
      '<div class="cv-contact">' + contactLine() + '</div></header>' +
      section('Ringkasan Profesional', summaryHtml()) +
      section('Pengalaman & Proyek', experience) +
      section('Pendidikan', education) +
      section('Sertifikasi & Pelatihan', certHtml()) +
      section('Keahlian', skillHtml(false)) +
      section('Bahasa', languagesHtml()) + '</div>';
  }
  function renderModern() {
    var contact = cvData.email || cvData.phone || cvData.location || cvData.linkedin || cvData.website ? '<section class="cv-section"><h2 class="cv-section-title">Kontak</h2><div class="cv-section-content"><div class="cv-contact">' + contactLine() + '</div></div></section>' : '';
    var exp = itemList(cvData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(cvData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-modern"><aside class="cv-sidebar">' +
      (cvData.photo ? '<img class="cv-photo" src="' + cvData.photo + '" alt="Foto profil">' : '') +
      '<h1>' + escapeHtml(cvData.name || 'NAMA LENGKAP ANDA') + '</h1>' +
      (cvData.title ? '<p class="cv-role">' + escapeHtml(cvData.title) + '</p>' : '') +
      contact + section('Keahlian', skillHtml(true)) + section('Bahasa', languagesHtml()) +
      '</aside><div class="cv-main">' + section('Profil', summaryHtml()) + section('Pengalaman & Proyek', exp) +
      section('Pendidikan', edu) + section('Sertifikasi', certHtml()) + '</div></div>';
  }
  function renderExecutive() {
    var exp = itemList(cvData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(cvData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-executive">' + headerHtml(true, false) +
      '<div class="cv-body">' + section('Profil Profesional', summaryHtml()) +
      '<div class="cv-two-col"><div>' + section('Pengalaman & Proyek', exp) + section('Pendidikan', edu) + '</div>' +
      '<div>' + section('Keahlian', skillHtml(true)) + section('Sertifikasi', certHtml()) + section('Bahasa', languagesHtml()) + '</div></div></div></div>';
  }
  function renderSwiss() {
    var exp = itemList(cvData.experiences, 'role', 'company', 'period', null);
    var edu = itemList(cvData.educations, 'school', 'degree', 'period', 'note');
    return '<div class="cv-doc template-swiss">' + headerHtml(false, false) +
      section('Profil', summaryHtml()) + section('Pengalaman', exp) + section('Pendidikan', edu) +
      section('Kompetensi', skillHtml(false)) + section('Sertifikasi', certHtml()) + section('Bahasa', languagesHtml()) + '</div>';
  }
  function renderPreview() {
    var target = document.getElementById('cv-render-target');
    var renderer = { ats: renderATS, modern: renderModern, executive: renderExecutive, swiss: renderSwiss };
    var accent = safeAccent(cvData.accentColor);
    var html = renderer[cvData.template] ? renderer[cvData.template]() : renderATS();
    target.innerHTML = html;
    var doc = target.querySelector('.cv-doc');
    if (doc) {
      doc.style.setProperty('--cv-accent', accent);
      doc.classList.add('font-' + cvData.fontFamily, 'scale-' + cvData.fontScale);
    }
    document.getElementById('active-template').textContent = {
      ats: 'ATS Classic', modern: 'Modern Sidebar', executive: 'Executive', swiss: 'Swiss Grid'
    }[cvData.template] || 'ATS Classic';
    document.querySelectorAll('[data-template]').forEach(function (button) {
      var selected = button.getAttribute('data-template') === cvData.template;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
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
    renderLists();
    saveData();
    renderPreview();
  }
  function removeItem(list, index) {
    if (!Array.isArray(cvData[list]) || index < 0 || index >= cvData[list].length) return;
    cvData[list].splice(index, 1);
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
    scale.style.marginBottom = Math.max(0, (paper.offsetHeight * (zoom - 1))) + 'px';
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
    if (!window.confirm('Kosongkan seluruh data CV yang tersimpan di browser ini? Tindakan ini tidak dapat dibatalkan.')) return;
    cvData = clone(DEFAULT_DATA);
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) {}
    renderAll();
    switchTab('profile');
    switchMobilePreview(false);
    fitZoom();
    showToast('Formulir CV berhasil dikosongkan.');
  }
  function compressPhoto(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) {
        reject(new Error('Gunakan foto JPG, PNG, atau WebP.'));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        reject(new Error('Ukuran foto maksimal 5 MB.'));
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Foto tidak dapat dibaca.')); };
      reader.onload = function () {
        var image = new Image();
        image.onerror = function () { reject(new Error('File foto tidak valid.')); };
        image.onload = function () {
          var max = 700;
          var ratio = Math.min(1, max / Math.max(image.width, image.height));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * ratio));
          canvas.height = Math.max(1, Math.round(image.height * ratio));
          var context = canvas.getContext('2d');
          if (!context) { reject(new Error('Browser tidak mendukung pemrosesan foto.')); return; }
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
    renderPreview();
    var originalTitle = document.title;
    var fileName = (cvData.name || 'CV-Saya').trim().replace(/[^a-z0-9\- ]/gi, '').replace(/\s+/g, '-').slice(0, 60);
    document.title = 'CV-' + (fileName || 'Saya');
    window.print();
    window.setTimeout(function () { document.title = originalTitle; }, 1200);
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadData();
    renderAll();
    document.querySelectorAll('[data-field]').forEach(function (field) {
      field.addEventListener('input', function () {
        cvData[field.getAttribute('data-field')] = field.value;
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
        saveData();
        renderPreview();
      });
      container.addEventListener('click', function (event) {
        var button = event.target.closest('[data-remove]');
        if (button) removeItem(button.getAttribute('data-remove'), Number(button.getAttribute('data-index')));
      });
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
        updatePhotoPreview();
        saveData();
        renderPreview();
        showToast('Foto profil berhasil ditambahkan.');
      }).catch(function (error) {
        showToast(error.message || 'Foto tidak dapat diproses.');
      });
      event.target.value = '';
    });
    document.getElementById('remove-photo').addEventListener('click', function () {
      cvData.photo = '';
      updatePhotoPreview();
      saveData();
      renderPreview();
    });
    document.getElementById('download-button').addEventListener('click', downloadPDF);
    document.getElementById('reset-button').addEventListener('click', resetAll);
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