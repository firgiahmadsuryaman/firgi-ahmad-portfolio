(() => {
  'use strict';

  const LANGUAGE_KEY = 'firgi-language';
  const LEGACY_CV_KEY = 'firgi_cv_ui_language_v1';
  const validLanguage = value => value === 'id' || value === 'en';
  let language = window.location.pathname.startsWith('/en/') ? 'en' : 'id';
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
    localStorage.setItem(LEGACY_CV_KEY, language);
  } catch (_) {}

  const page = document.body.dataset.page || (location.pathname.indexOf('/artikel/') === 0 ? 'archive' : 'guide');

  const english = page === 'archive' ? {
    '.back': '← BACK TO PORTFOLIO',
    '.hero .eyebrow': 'FIELD NOTES · INSIGHTS · RESOURCES',
    '.hero h1': 'ARTICLES & GUIDES<span style="color:#60a5fa">.</span>',
    '.hero .lead': 'Practical notes and guides on software engineering, web development, technology careers, and the process of building digital products.',
    '.count': '1 ARTICLE AVAILABLE · UPDATED DECEMBER 13, 2026',
    '.card .meta': 'CAREER · INFORMATICS <span>DEC 13, 2026</span><span>8 MIN READ</span>',
    '.card h2': 'Informatics Student CV Example for IT Internships and Junior Developer Roles',
    '.card p': 'A practical guide to building an Informatics student CV that highlights software projects, technical skills, and GitHub links—even without formal work experience.',
    'footer span:last-child': '<a href="/">Portfolio</a> · <a href="/buat-cv-gratis/">CV Builder</a>'
  } : {
    '.back': '← PORTFOLIO',
    '.hero .eyebrow': 'CAREER GUIDE · INFORMATICS',
    '.hero h1': 'Informatics Student CV Example for IT Internships and Junior Developer Roles',
    '.hero .lead': 'Having no formal work experience does not mean your CV has to be empty. For IT internships or junior developer roles, academic projects, personal applications, team contributions, and technical skills can show that you have built something.',
    '.meta .pill:nth-child(1)': 'A guide for students & fresh graduates',
    '.meta .pill:nth-child(2)': 'Updated December 13, 2026',
    '.meta .pill:nth-child(3)': 'By Firgi Ahmad Suryaman',

    '.article h2': [
      'What Should an Informatics Student Highlight in a CV?',
      'Recommended CV Structure',
      'CV Profile Summary Example',
      'How to Describe GitHub Projects to Recruiters',
      'Technical Skills to Include',
      'Make Your CV Easier for ATS and Recruiters to Read',
      'Common CV Mistakes That Weaken a Student Application',
      'Checklist Before Sending an Application',
      'Build a CV from an Editable Template',
      'Common Questions About Informatics Student CVs'
    ],
    '.article h3': [
      'Example Project Description Format',
      'Examples of Software Projects You Can Explain',
      'Can students create a CV without work experience?',
      'How many projects should I include?',
      'Should a student CV be one page?',
      'Do I need to include a photo?',
      'Does an ATS template guarantee that my CV will pass screening?'
    ],
    '.article p': [
      'Recruiters looking for interns or junior developers need to understand three things quickly: the technical foundations you have, what you have worked on, and the role you played. If you have no formal work experience yet, do not invent a job title. Use a <strong>Selected Projects</strong> section to show work that can be reviewed.',
      'Tailor your CV to the job description. A backend internship CV should highlight APIs, databases, authentication, and testing you have actually done. For a frontend internship, prioritize interfaces, responsiveness, accessibility, and API integration when relevant.',
      'Write about work you can explain in an interview. Two projects you understand deeply are better than a long list of technologies you have never used.',
      'For students without work experience, place projects before education when they are stronger and more relevant. If you have only a few projects, list education first.',
      'Avoid generic summaries such as “hard-working, disciplined, and a team player” without evidence. Mention your focus and the type of work you want to do.',
      'Replace every bracketed placeholder with real experience. Do not describe academic assignments or personal projects as “professional experience”; state the context clearly.',
      'A project name alone is not enough. Explain the problem, what you built, your specific contribution, and the technologies used. Follow this simple formula: <strong>action verb + work performed + verifiable context or outcome.</strong>',
      'The examples above are writing patterns, not claims that you have built those features. Use only details that actually exist in your repository.',
      'If you have built a similar application, the descriptions below show how to explain project scope without inventing impact metrics:',
      'Do not claim to be the sole developer if the project was built by a team. Describe the part you were responsible for and distinguish your personal contribution from the group’s results.',
      'Choose skills based on the role you are applying for, not by copying a technology list from a job advertisement. Group them so recruiters can scan them easily.',
      'When stating skill levels, use realistic terms such as beginner, intermediate, or advanced. You do not need to assign an arbitrary 1–10 score that is difficult to verify.',
      'A simple format can improve readability, but no template guarantees that a CV will pass every ATS. Recruitment systems vary, and your CV must still match the role.',
      'NEXT STEP',
      'Use the free CV Builder to start with a fresh graduate example or a blank document. Add your own experience, choose a template, review the A4 preview, and save it as a PDF.',
      'Yes. Highlight academic projects, personal projects, student organizations, competitions, or relevant activities you have actually completed. Do not present academic projects as formal work experience.',
      'Choose two to four relevant projects and explain your contribution clearly. The quality of the explanation matters more than the number of projects.',
      'One page is usually enough for a student or fresh graduate as long as important details remain readable. Do not shrink the font excessively just to force everything onto one page.',
      'Not always. Follow the job posting and the hiring practices of the company or target country. For many technology roles, projects and skills matter more than a photo.',
      'No. A simple template can make the document easier to read, but it cannot guarantee that you will pass an ATS or recruiter screening. Accuracy and relevance still come first.'
    ],
    '.article li': [
      '<strong>Name and contact:</strong> full name, city, phone number, professional email, LinkedIn, GitHub, and portfolio link.',
      '<strong>Profile summary:</strong> two or three sentences about your education, technical focus, and the opportunities you are looking for.',
      '<strong>Technical skills:</strong> group programming languages, frameworks, databases, tools, and concepts you genuinely understand.',
      '<strong>Selected projects:</strong> two to four relevant projects with a description, your contribution, technologies, and a demo or repository link.',
      '<strong>Education:</strong> degree programme, university, study start or expected graduation year, and relevant coursework when useful.',
      '<strong>Additional experience:</strong> student organizations, event committees, freelance work, competitions, or community contributions when relevant.',
      '<strong>Certifications and languages:</strong> list credentials you have actually earned and describe your language proficiency honestly.',
      '<strong>Business operations app:</strong> describe the inventory, expense tracking, cash flow, and reporting modules you implemented. Case study: <a href="/projects/motoledger/">MotoLedger</a>.',
      '<strong>Finance dashboard:</strong> describe transaction records, cash flow summaries, financial goals, or how principal is separated from investment value. Example: <a href="/projects/wealthpilot/">WealthPilot</a>.',
      '<strong>Academic attendance prototype:</strong> describe the authentication, QR or token flow, verification, and reporting features that are actually available in the prototype. Example: <a href="/projects/attendance-uti/">Attendance UTI</a>.',
      '<strong>Tourism information platform:</strong> describe destination search, category filters, reviews, or analytics views that you actually built. Example: <a href="/projects/wisataku/">WisataKu</a>.',
      '<strong>Languages:</strong> list programming languages you have used to build software, such as JavaScript, Python, Java, or PHP.',
      '<strong>Frameworks:</strong> include frameworks you have used in a project, not just ones you have watched in a tutorial.',
      '<strong>Databases:</strong> mention the systems you have used and what you understand, such as table relationships, queries, or migrations.',
      '<strong>Tools:</strong> Git, GitHub, Postman, Docker, or other tools you have genuinely used.',
      '<strong>Concepts:</strong> APIs, OOP, data structures, authentication, responsive design, and testing—provided you can explain them with examples.',
      'Use common section headings such as Summary, Education, Experience, Projects, Skills, and Certifications.',
      'Prefer a single-column layout with selectable text instead of a CV rendered entirely as an image.',
      'Avoid complex tables, icons that replace information, skill charts, and excessive decoration in an ATS-focused version.',
      'Use readable fonts, consistent sizes, and sufficient contrast.',
      'Save the CV as a PDF and check that text can be selected and the reading order is correct.',
      'Use a professional file name, such as <strong>Full-Name-CV-Backend-Intern.pdf</strong>.',
      'Listing every technology you have tried even though you cannot explain how you used it.',
      'Adding projects without a repository link, demo, or explanation of your contribution.',
      'Using long paragraphs to describe a single project.',
      'Inventing work experience, certifications, user numbers, or business impact.',
      'Sending the same CV for frontend, backend, data, and IT support roles without tailoring it.',
      'Leaving GitHub links empty, using private repositories without explanation, or linking to inactive demos.',
      'Failing to check spelling, contact details, and the file name before applying.',
      'Your contact information and profile links are correct.',
      'Your profile summary matches the role you are applying for.',
      'Your projects show your own contribution and the technologies you actually used.',
      'Your repositories include a README with setup instructions, features, and screenshots when relevant.',
      'You have reviewed your CV on both desktop and mobile.',
      'The PDF opens correctly, its text is selectable, and it contains no blank pages.',
      'Your file name and email address look professional.'
    ],
    '.article .note > strong': 'Key principle:',
    '.article .sample .kicker': ['ADAPTABLE EXAMPLE', 'PROJECT DESCRIPTION FORMAT'],
    '.article .sample pre': [
      'Informatics undergraduate interested in web application development and backend engineering. Has built academic and personal projects using [programming languages/frameworks you genuinely know], including data management with [database]. Looking for an internship to develop skills in software development, team collaboration, and software engineering practices.',
      'PROJECT NAME — [Application type]\nRole: [Personal project / team project / academic assignment]\n• Built [main function] to support [users or need].\n• Implemented [feature or technical contribution you actually completed].\n• Used [language, framework, database, and tools].\nGitHub: https://github.com/username/repository\nDemo: https://example.com (if available)'
    ],
    '.article .compare th': ['Less informative', 'More specific'],
    '.article .compare td': [
      'Built a cashier application with Python.',
      'Developed a transaction-recording application using Python and [database], with [features you actually built] to support [user need].',
      'Built a website using React.',
      'Developed a responsive interface for a [type of application], integrated [API/data], and managed state for the [feature] workflow.',
      'Worked on a database project.',
      'Designed tables and relationships for [domain], wrote queries for [requirement], and tested [data validation or integrity] scenarios.'
    ],
    '.cta .kicker': 'NEXT STEP',
    '.cta a.button': 'Open the Free CV Builder ↗',
    '.toc h2': 'IN THIS ARTICLE',
    '.toc a': [
      'What to highlight',
      'CV structure',
      'Profile summary example',
      'GitHub projects',
      'Technical skills',
      'ATS and recruiters',
      'Common mistakes',
      'Application checklist',
      'FAQ'
    ],
    '.foot span:last-child': '<a href="/artikel/">All Articles</a> · <a href="/buat-cv-gratis/">CV Builder</a> · <a href="/">Portfolio</a> · <a href="https://github.com/firgiahmadsuryaman">GitHub</a>'
  };

  const meta = page === 'archive' ? {
    title: 'Articles & Guides | Firgi Ahmad Suryaman',
    description: 'Practical articles and guides on software engineering, technology careers, web development, and digital product building.',
    ogTitle: 'Articles & Guides | Firgi Ahmad Suryaman',
    ogDescription: 'Practical articles and guides about software engineering, technology careers, and digital product development.',
    twitterTitle: 'Articles & Guides | Firgi Ahmad Suryaman',
    twitterDescription: 'Practical guides on software engineering, technology careers, and digital product development.'
  } : {
    title: 'Informatics Student CV Example for IT Internships | Firgi Ahmad',
    description: 'Learn how to create an Informatics student CV for IT internships and junior developer roles. Includes CV structure, profile examples, GitHub project descriptions, technical skills, and a free template.',
    ogTitle: 'Informatics Student CV Example for IT Internships and Junior Developer Roles',
    ogDescription: 'A practical guide to building an Informatics student CV, highlighting software projects, technical skills, and GitHub links—even without formal work experience.',
    twitterTitle: 'Informatics Student CV Example for IT Internships',
    twitterDescription: 'CV structure, profile summary examples, GitHub project descriptions, and technical skills for Informatics students.'
  };

  const originalHtml = new Map();
  const originalJsonLdText = (document.querySelector('script[type="application/ld+json"]') || {}).textContent || '';
  Object.keys(english).forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
      originalHtml.set(selector + '::' + index, element.innerHTML);
    });
  });

  function setMeta(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute('content', value);
  }

  function applyLanguage() {
    Object.keys(english).forEach(selector => {
      const targets = Array.from(document.querySelectorAll(selector));
      const translated = english[selector];
      targets.forEach((element, index) => {
        if (language === 'en') {
          const value = Array.isArray(translated) ? translated[index] : translated;
          if (typeof value === 'string') element.innerHTML = value;
        } else {
          const original = originalHtml.get(selector + '::' + index);
          if (typeof original === 'string') element.innerHTML = original;
        }
      });
    });

    const articleList = document.querySelector('.list');
    if (articleList) articleList.setAttribute('aria-label', language === 'en' ? 'Article list' : 'Daftar artikel');
    document.documentElement.lang = language;
    document.title = language === 'en' ? meta.title : document.body.dataset.originalTitle || document.title;
    const description = language === 'en' ? meta.description : document.body.dataset.originalDescription;
    const ogTitle = language === 'en' ? meta.ogTitle : document.body.dataset.originalOgTitle;
    const ogDescription = language === 'en' ? meta.ogDescription : document.body.dataset.originalOgDescription;
    const twitterTitle = language === 'en' ? meta.twitterTitle : document.body.dataset.originalTwitterTitle;
    const twitterDescription = language === 'en' ? meta.twitterDescription : document.body.dataset.originalTwitterDescription;
    if (description) setMeta('meta[name="description"]', description);
    if (ogTitle) setMeta('meta[property="og:title"]', ogTitle);
    if (ogDescription) setMeta('meta[property="og:description"]', ogDescription);
    if (twitterTitle) setMeta('meta[name="twitter:title"]', twitterTitle);
    if (twitterDescription) setMeta('meta[name="twitter:description"]', twitterDescription);
    setMeta('meta[property="og:locale"]', language === 'en' ? 'en_US' : 'id_ID');

    const jsonLd = document.querySelector('script[type="application/ld+json"]');
    if (jsonLd) {
      try {
        const data = JSON.parse(originalJsonLdText);
        const nodes = Array.isArray(data['@graph']) ? data['@graph'] : [data];
        nodes.forEach(node => {
          if (node['@type'] === 'Article' || node['@type'] === 'CollectionPage') {
            node.inLanguage = language === 'en' ? 'en-US' : 'id-ID';
            if (language === 'en' && node['@type'] === 'Article') {
              node.headline = meta.ogTitle;
              node.description = meta.ogDescription;
            }
            if (language === 'en' && node['@type'] === 'CollectionPage') {
              node.name = meta.ogTitle;
              node.description = meta.ogDescription;
            }
          }
        });
        jsonLd.textContent = JSON.stringify(data);
      } catch (_) {}
    }

    const brand = document.querySelector('.brand');
    if (brand) brand.setAttribute('aria-label', language === 'en' ? 'Back to portfolio' : 'Kembali ke portofolio');

    updateLocalizedLinks();
    const switcher = document.querySelector('.locale-switch');
    if (switcher) {
      switcher.setAttribute('aria-label', language === 'en' ? 'Choose page language' : 'Pilih bahasa halaman');
      switcher.querySelectorAll('[data-site-language]').forEach(button => {
        const selected = button.dataset.siteLanguage === language;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
    }
  }

  function updateLocalizedLinks() {
    const links = language === 'en' ? {
      '/': '/en/',
      '/#portfolio': '/en/#portfolio',
      '/artikel/': '/en/articles/',
      '/panduan/contoh-cv-mahasiswa-informatika/': '/en/guides/informatics-student-cv/',
      '/buat-cv-gratis/': '/en/free-cv-builder/'
    } : {
      '/en/': '/',
      '/en/#portfolio': '/#portfolio',
      '/en/articles/': '/artikel/',
      '/en/guides/informatics-student-cv/': '/panduan/contoh-cv-mahasiswa-informatika/',
      '/en/free-cv-builder/': '/buat-cv-gratis/'
    };
    document.querySelectorAll('a[href]').forEach(anchor => {
      const href = anchor.getAttribute('href');
      if (links[href]) anchor.setAttribute('href', links[href]);
    });
  }

  function addSwitcher() {
    const header = document.querySelector('.top');
    if (!header || document.querySelector('.locale-switch')) return;
    const group = document.createElement('div');
    group.className = 'locale-switch';
    group.setAttribute('role', 'group');
    group.innerHTML = '<button type="button" data-site-language="id">ID</button><button type="button" data-site-language="en">EN</button>';
    group.addEventListener('click', event => {
      const button = event.target.closest('[data-site-language]');
      if (!button) return;
      const nextLanguage = button.dataset.siteLanguage === 'id' ? 'id' : 'en';
      try {
        localStorage.setItem(LANGUAGE_KEY, nextLanguage);
        localStorage.setItem(LEGACY_CV_KEY, nextLanguage);
      } catch (_) {}
      const destination = page === 'archive'
        ? (nextLanguage === 'en' ? '/en/articles/' : '/artikel/')
        : (nextLanguage === 'en' ? '/en/guides/informatics-student-cv/' : '/panduan/contoh-cv-mahasiswa-informatika/');
      window.location.assign(destination);
    });
    header.appendChild(group);
  }

  function storeOriginalMeta() {
    document.body.dataset.originalTitle = document.title;
    const read = selector => {
      const node = document.querySelector(selector);
      return node ? node.getAttribute('content') : '';
    };
    document.body.dataset.originalDescription = read('meta[name="description"]');
    document.body.dataset.originalOgTitle = read('meta[property="og:title"]');
    document.body.dataset.originalOgDescription = read('meta[property="og:description"]');
    document.body.dataset.originalTwitterTitle = read('meta[name="twitter:title"]');
    document.body.dataset.originalTwitterDescription = read('meta[name="twitter:description"]');
  }

  const style = document.createElement('style');
  style.textContent = '.locale-switch{display:flex;align-items:center;gap:3px;padding:4px;border:1px solid #263449;background:#101827;border-radius:999px;flex:0 0 auto}.locale-switch button{border:0;background:transparent;color:#93a8c1;padding:6px 9px;border-radius:999px;font:800 10px/1 Inter,Arial,sans-serif;letter-spacing:.08em;cursor:pointer}.locale-switch button.is-active{background:#1e3a5f;color:#eff6ff}.locale-switch button:focus-visible{outline:2px solid #60a5fa;outline-offset:2px}@media(max-width:520px){.top{gap:8px}.locale-switch{padding:2px}.locale-switch button{padding:5px 7px;font-size:9px}.back{font-size:8px!important;letter-spacing:.04em!important}}';
  document.head.appendChild(style);

  storeOriginalMeta();
  addSwitcher();
  applyLanguage();

  // Each URL owns one language variant; cross-tab preferences do not override it.
})();