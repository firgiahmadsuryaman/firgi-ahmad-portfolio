import React, { useState, useEffect, useRef, useContext, createContext, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion, AnimatePresence, MotionConfig, useScroll, useTransform,
  useSpring, useReducedMotion, useAnimationFrame, useInView
} from 'framer-motion';
import {
  ArrowUpRight, ArrowDown, ArrowRight, X, Menu, Github, Linkedin,
  Download, Pause, Play, Search, Plus, Minus, ChevronLeft, ChevronRight,
  ExternalLink, Code2, Terminal, Layers3, Database, Cpu, Globe2,
  BriefcaseBusiness, GraduationCap, Mail, Send, Check, Sparkles, BookOpen, FileImage, FileSpreadsheet, FileText, Presentation
} from 'lucide-react';
import archive from './data/projects.json';
import certifications from './data/certifications.json';
import './styles.css';

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];
const categories = ['All', 'Product', 'Finance', 'Education', 'Travel'];
const skills = ['Python', 'Flask', 'FastAPI', 'JavaScript', 'TypeScript', 'SQL', 'SQLite', 'MySQL', 'PostgreSQL', 'NestJS', 'Next.js', 'React Native', 'Prisma', 'Docker', 'Git', 'OpenCV', 'MediaPipe'];
const processSteps = [
  ['01', 'DISCOVER THE PROBLEM', 'Understand the people, friction points, and outcome before choosing a technical solution.'],
  ['02', 'SHAPE THE PRODUCT', 'Translate the needs into user flows, requirements, data models, and a focused first release.'],
  ['03', 'ENGINEER THE SYSTEM', 'Build the interface, backend logic, integrations, and data layer as one coherent product.'],
  ['04', 'TEST & IMPROVE', 'Validate real workflows, handle edge cases, and refine reliability, clarity, and performance.'],
  ['05', 'DELIVER & ITERATE', 'Prepare the product for use, document the work, and improve it through practical feedback.'],
];
const journeyItems = [
  { title: 'MotoLedger', place: 'Internal motorcycle business PWA', text: 'A business workspace for motorcycle inventory, purchase capital, service and operating expenses, cash flow, savings, and reporting. The product work covers workflow design, database changes, role-based access, automated tests, analytics, and deployment.' },
  { title: 'WealthPilot', place: 'Personal finance dashboard', text: 'A finance dashboard focused on transaction records, cash flow, investment tracking, and financial targets. It separates deposited principal from market value and profit/loss, while documenting the limits of its market-data sources and manual gold-price snapshots.' },
  { title: 'Attendance UTI', place: 'Academic attendance web prototype', text: 'A role-based academic attendance prototype for Admin, Lecturer, and Student workflows. It combines academic schedules, QR/token sessions, guided face enrollment, face verification, attendance reports, and PDF/Excel exports. Its liveness checks are basic safeguards, and it is not connected to the university’s official academic system.' },
  { title: 'WisataKu', place: 'Lampung tourism discovery platform', text: 'A tourism product for exploring Lampung destinations through search, category filters, destination information, ratings/reviews, and analytics. Its documented ecosystem includes a NestJS API, a Next.js CMS, and an Android application using React Native Expo.' },
];

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as];
  return <Component className={className} initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.12 }} transition={{ duration: enabled ? 0.75 : 0, delay, ease: EASE }}>{children}</Component>;
}

const FORMAT_ICONS = {
  PDF: FileText,
  JPG: FileImage,
  DOCX: FileText,
  PPTX: Presentation,
  XLSX: FileSpreadsheet,
};

function ConversionMark({ from, to }) {
  const FromIcon = FORMAT_ICONS[from];
  const ToIcon = FORMAT_ICONS[to];
  return <span className="tools-format-flow" aria-label={`${from} to ${to}`}>
    <span className={`tools-format-file format-${from.toLowerCase()}`}>
      <FromIcon size={19} strokeWidth={1.8} /><b>{from}</b>
    </span>
    <ArrowRight className="tools-format-arrow" size={17} aria-hidden="true" />
    <span className={`tools-format-file format-${to.toLowerCase()}`}>
      <ToIcon size={19} strokeWidth={1.8} /><b>{to}</b>
    </span>
  </span>;
}

function ToolsPromo() {
  const items = [
    { title: 'PDF TO JPG', from: 'PDF', to: 'JPG', description: 'Convert every PDF page into high-quality JPG images.', href: '/tools/pdf-to-jpg/', available: true },
    { title: 'JPG TO PDF', from: 'JPG', to: 'PDF', description: 'Combine multiple JPG images into one PDF document.', href: '/tools/jpg-to-pdf/', available: true },
    { title: 'PDF TO WORD', from: 'PDF', to: 'DOCX', description: 'Turn PDF text into an editable Word document.', available: false },
    { title: 'PDF TO POWERPOINT', from: 'PDF', to: 'PPTX', description: 'Create presentation slides from PDF pages.', available: false },
    { title: 'PDF TO EXCEL', from: 'PDF', to: 'XLSX', description: 'Extract tabular information into a spreadsheet.', available: false },
    { title: 'WORD TO PDF', from: 'DOCX', to: 'PDF', description: 'Convert Word documents into shareable PDF files.', available: false },
    { title: 'POWERPOINT TO PDF', from: 'PPTX', to: 'PDF', description: 'Export presentation slides as a PDF document.', available: false },
    { title: 'EXCEL TO PDF', from: 'XLSX', to: 'PDF', description: 'Convert spreadsheet sheets into a PDF document.', available: false },
  ];

  return <section id="tools" className="tools-promo section-wrap" aria-labelledby="tools-promo-title">
    <Reveal className="tools-promo-heading">
      <div>
        <span className="eyebrow">FREE PDF & DOCUMENT TOOLS</span>
        <h2 id="tools-promo-title">CONVERT DOCUMENTS.<br/>KEEP WORKING<span className="accent">.</span></h2>
      </div>
      <div className="tools-promo-intro">
        <p>Practical file converters for everyday work. Start with PDF and JPG tools that run directly in your browser. More formats are being prepared.</p>
        <a className="text-link" href="/tools/">EXPLORE ALL TOOLS <ArrowRight size={19}/></a>
      </div>
    </Reveal>
    <div className="tools-promo-grid">
      {items.map(item => item.available
        ? <a className="tools-promo-card is-available" href={item.href} key={item.title}>
            <ConversionMark from={item.from} to={item.to}/>
            <span className="tools-promo-status">AVAILABLE NOW</span>
            <h3>{item.title}</h3><p>{item.description}</p>
            <span className="tools-promo-open">OPEN CONVERTER <ArrowUpRight size={14}/></span>
          </a>
        : <article className="tools-promo-card is-planned" key={item.title} aria-label={item.title + ' — in development'}>
            <ConversionMark from={item.from} to={item.to}/>
            <span className="tools-promo-status">IN DEVELOPMENT</span>
            <h3>{item.title}</h3><p>{item.description}</p>
          </article>
      )}
    </div>
  </section>;
}

function MediaImage({ src, alt, className = '', priority = false }) {
  const [state, setState] = useState('loading');
  return <span className={`media-image ${state} ${className}`}>
    {state === 'error' && <span className="image-fallback"><span className="display">FA.</span><span>Project preview not provided</span></span>}
    <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="960" height="600" onLoad={() => setState('loaded')} onError={() => setState('error')} />
  </span>;
}

function Magnetic({ children, className = '', ...props }) {
  const enabled = useContext(MotionContext);
  const x = useSpring(0, { stiffness: 220, damping: 20 });
  const y = useSpring(0, { stiffness: 220, damping: 20 });
  return <motion.a className={className} style={{ x, y }} onPointerMove={e => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.12);
    y.set((e.clientY - r.top - r.height / 2) * 0.2);
  }} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

function Header({ enabled, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const isEnglishRoute = window.location.pathname.startsWith('/en/');
  const toggleLanguage = () => {
    const nextLanguage = isEnglishRoute ? 'id' : 'en';
    try { localStorage.setItem('firgi-language', nextLanguage); } catch {}
    window.location.assign(nextLanguage === 'en' ? '/en/' : '/');
  };
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const links = [['portfolio', 'Projects'], ['cv-tool', 'Free CV Builder'], ['tools', 'Tools'], ['articles', 'Articles'], ['certifications', 'Certifications'], ['focus', 'Focus'], ['approach', 'Approach'], ['about', 'About'], ['journey', 'Journey'], ['contact', 'Contact']];
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Firgi Ahmad, home"><img className="brand-symbol" src="/Asset/img/fa-monogram.svg" alt="" width="34" height="26"/><span className="brand-name">FIRGI AHMAD</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([id, label]) => <a key={id} href={id === 'tools' ? '/tools/' : id === 'cv-tool' ? '/buat-cv-gratis/' : id === 'articles' ? '/artikel/' : `#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
    <div className="header-actions">
      <button className="motion-toggle" onClick={onToggle} aria-label={enabled ? 'Motion on' : 'Motion off'} aria-pressed={!enabled}>{enabled ? <Pause size={13} /> : <Play size={13} />}<span>Motion {enabled ? 'on' : 'off'}</span></button>
      <button className="language-toggle" type="button" onClick={toggleLanguage} data-current-lang={isEnglishRoute ? 'en' : 'id'} aria-label="EN / ID" title="EN / ID"><span data-lang-option="en">EN</span><i>/</i><span data-lang-option="id">ID</span></button>
      <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
      <button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{[['home', 'Home'], ...links].map(([id, label], i) => <a key={id} href={id === 'tools' ? '/tools/' : id === 'cv-tool' ? '/buat-cv-gratis/' : id === 'articles' ? '/artikel/' : `#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero() {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  return <section id="home" className="hero" ref={ref}>
    <div className="hero-top"><span>INFORMATICS STUDENT<br/><span className="muted">SOFTWARE DEVELOPER</span></span><span className="availability"><i />BUILDING DIGITAL PRODUCTS</span></div>
    <motion.div className="hero-title display" aria-hidden="true" style={enabled ? { y: titleY } : {}} initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.25, ease: EASE }}>PORTFOLIO</motion.div>
    <div className="hero-layout">
      <motion.div className="hero-intro" style={enabled ? { y: copyY } : {}} initial={enabled ? { opacity: 0, x: -28 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.85, delay: 0.2, ease: EASE }}>
        <p className="handwriting">Hello, I’m</p>
        <h1 className="display">FIRGI<span>.</span><span className="sr-only"> Ahmad Suryaman</span></h1>
        <p className="hero-fullname">FIRGI AHMAD SURYAMAN</p>
        <p className="hero-role">INFORMATICS STUDENT<br/>SOFTWARE ENGINEERING · TECH BUILDER</p>
        <p className="hero-description">I’m an Informatics student at Universitas Teknokrat Indonesia with a strong interest in software engineering, backend and full-stack development, API and database design, and product development. I enjoy translating real-world needs into practical digital solutions — from understanding the problem and planning the system to building, testing, and improving the product.</p>
        <Magnetic href="#portfolio" className="primary-link">Explore my work <ArrowDown size={17}/></Magnetic>
        <a className="hero-tool-link" href="/buat-cv-gratis/">BUAT CV GRATIS <ArrowUpRight size={13}/></a>
        <span className="hero-location"><Globe2 size={12} /> UNIVERSITAS TEKNOKRAT INDONESIA · INFORMATICS</span>
      </motion.div>
      <motion.div className="hero-portrait" style={enabled ? { y: portraitY } : {}} initial={enabled ? { opacity: 0, scale: 0.965 } : false} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.05, delay: 0.12, ease: EASE }}>
        <div className="hero-portrait-frame">
          <img className="hero-profile-image" src="/Asset/img/firgi-portrait.webp" alt="Professional portrait of Firgi Ahmad Suryaman" width="1254" height="1254" fetchPriority="high" />
          <span className="portrait-light" aria-hidden="true" />
          <div className="portrait-caption"><span>FIRGI AHMAD</span><small>INFORMATICS · UNIVERSITAS TEKNOKRAT INDONESIA</small></div>
        </div>
        <div className="portrait-chip"><span className="portrait-chip-dot"/> PRODUCT BUILDER <span> / 2026</span></div>
      </motion.div>
      <motion.div className="hero-side" initial={enabled ? { opacity: 0, x: 22 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.38, ease: EASE }}>
        <div className="hero-manifesto"><span className="crosshair" aria-hidden="true">✳</span><p>Think clearly.<br/>Build deliberately.</p></div>
        <div className="hero-stats"><div><span className="display">04</span><p>SELECTED<br/>PROJECTS</p></div><div><span className="display">2023</span><p>INFORMATICS<br/>SINCE</p></div><div className="hero-award-stat"><span className="display">∞</span><p>ALWAYS<br/>LEARNING</p></div><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><Github size={16}/><span>VIEW GITHUB</span></a></div>
      </motion.div>
    </div>
    <div className="hero-bottom"><a className="reel-button" href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><span className="play-circle"><ArrowUpRight size={13}/></span>EXPLORE SOURCE<span className="muted">GITHUB</span></a><span className="hero-scroll">SCROLL TO DISCOVER <ArrowDown size={13}/></span><span className="edition">SELECTED BUILDS / 2026</span></div>
  </section>;
}
function ProjectCard({ project, index, onOpen }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  return <motion.article ref={ref} className="project-card" layout initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.08 }} transition={{ duration: enabled ? 0.6 : 0, delay: (index % 3) * 0.06, ease: EASE }} exit={{ opacity: 0, scale: 0.96 }}>
    {project.detailUrl ? <a className="project-open" href={project.detailUrl} aria-label={`View ${project.title} case study`}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt={`${project.title} preview`}/></motion.div><span className="project-type">{project.category.toUpperCase()} / PROJECT</span><span className="project-hover"><ArrowUpRight size={22}/></span><span className="project-frame" aria-hidden="true" /></a> : <button className="project-open" onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt={`${project.title} preview`}/></motion.div><span className="project-type">{project.category.toUpperCase()} / PROJECT</span><span className="project-hover"><ArrowUpRight size={22}/></span><span className="project-frame" aria-hidden="true" /></button>}
    {project.detailUrl ? <a className="project-caption" href={project.detailUrl}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.role}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></a> : <button className="project-caption" onClick={() => onOpen(project)}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.role}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></button>}
  </motion.article>;
}

function BrandStrip() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const width = useRef(0);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const update = () => { width.current = ref.current?.querySelector('.brand-set')?.getBoundingClientRect().width || 0; };
    const observer = new ResizeObserver(update);
    observer.observe(ref.current); update();
    return () => observer.disconnect();
  }, []);
  useAnimationFrame((time, delta) => {
    if (!enabled || paused || interacting || !inView || !ref.current || !width.current) return;
    ref.current.scrollLeft += Math.min(delta, 40) * 0.035;
    if (ref.current.scrollLeft >= width.current) ref.current.scrollLeft -= width.current;
  });
  return <Reveal className="brand-section"><div className="brand-heading"><p>TOOLS I WORK WITH<br/><strong>THE BUILDING BLOCKS.</strong></p><div><button className="icon-button" aria-label={paused ? 'Play technology rail' : 'Pause technology rail'} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button><button className="icon-button" onClick={() => ref.current?.scrollBy({ left: -180, behavior: enabled ? 'smooth' : 'instant' })} aria-label="Previous technologies"><ChevronLeft size={17}/></button><button className="icon-button" onClick={() => ref.current?.scrollBy({ left: 180, behavior: enabled ? 'smooth' : 'instant' })} aria-label="Next technologies"><ChevronRight size={17}/></button></div></div><div className="brand-viewport" ref={ref} onPointerEnter={e => { if (e.pointerType === 'mouse') setInteracting(true); }} onPointerLeave={() => setInteracting(false)} onPointerDown={() => setPaused(true)} tabIndex={0} role="region" aria-label="Technology stack, scroll to explore"><div className="brand-rail">{[0,1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{skills.map((skill, i) => <div className="brand-logo" key={skill}><span className="tech-index">0{(i % 9) + 1}</span><span>{skill}</span></div>)}</div>)}</div></div></Reveal>;
}

function Portfolio({ onProject }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(9);
  const results = archive.filter(p => (category === 'All' || p.category === category) && `${p.title} ${p.category} ${p.role} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  const projects = expanded || category !== 'All' || query ? results.slice(0, limit) : archive.slice(0, 4);
  return <section id="portfolio" className="portfolio section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>THINGS I’VE BUILT<span className="accent">.</span></h2></div><button className="text-link" onClick={() => { if (expanded) { setExpanded(false); setCategory('All'); setQuery(''); } else { setExpanded(true); setLimit(9); } }}>{expanded ? 'FEATURED PROJECTS' : 'VIEW ALL PROJECTS'}<ArrowRight size={21}/></button></Reveal>
    <Reveal className="portfolio-toolbar"><div className="filters" role="group" aria-label="Project category">{categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => { setCategory(c); setExpanded(true); setLimit(9); }}>{c}{c === category && <motion.span className="filter-line" layoutId="filter-line"/>}</button>)}</div><label className="search-box"><Search size={15}/><span>Search</span><input aria-label="Search projects" type="search" placeholder="Project or technology…" value={query} onChange={e => { setQuery(e.target.value); setExpanded(true); setLimit(9); }}/></label></Reveal>
    <motion.div className="project-grid" layout><AnimatePresence mode="popLayout">{projects.map((p, i) => <ProjectCard key={`${p.category}-${p.title}`} project={p} index={i} onOpen={onProject}/>)}</AnimatePresence></motion.div>
    {projects.length === 0 && <div className="empty-state"><p>No projects match “{query}”.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All'); }}>Reset search <X size={15}/></button></div>}
    {expanded && results.length > limit && <div className="load-more"><button className="outline-button" onClick={() => setLimit(v => v + 9)}>Load more projects <Plus size={16}/></button><span>{projects.length} of {results.length} projects</span></div>}
    <BrandStrip/>
  </section>;
}


const articleItems = [{
  title: 'Informatics Student CV Example for IT Internships and Junior Developer Roles',
  category: 'CAREER · INFORMATICS',
  date: 'DEC 13, 2026',
  read: '8 MIN READ',
  description: 'A practical guide to building an Informatics student CV that highlights software projects, technical skills, and GitHub links—even without formal work experience.',
  url: '/panduan/contoh-cv-mahasiswa-informatika/'
}];

function ArticlesPreview() {
  const article = articleItems[0];
  return <section id="articles" className="articles-preview section-wrap" aria-labelledby="articles-title">
    <Reveal className="section-heading"><div><span className="eyebrow">05 / NOTES & RESOURCES</span><h2 id="articles-title">ARTICLES & GUIDES<span className="accent">.</span></h2></div><a className="text-link" href="/artikel/">VIEW ALL ARTICLES <ArrowRight size={21}/></a></Reveal>
    <Reveal className="article-feature-card">
      <a className="article-feature-main" href={article.url}>
        <div className="article-feature-top"><span>{article.category}</span><span>{article.date} <i/> {article.read}</span></div>
        <h3>{article.title}</h3><p>{article.description}</p>
        <span className="article-read-link">READ THE GUIDE <ArrowUpRight size={17}/></span>
      </a>
      <a className="article-feature-side" href={article.url} aria-label={`Read ${article.title}`}>
        <span className="article-side-index display">01</span><span className="article-side-mark">FIELD<br/>NOTES<span>.</span></span>
        <span className="article-side-bottom">CAREER DEVELOPMENT / 2026 <ArrowUpRight size={17}/></span>
      </a>
    </Reveal>
  </section>;
}

function Recognition() {
  const areas = [
    ['01', 'Backend & API Engineering', 'Build structured services, integrations, and reliable data flows.', Code2],
    ['02', 'Full-stack Product Development', 'Connect clear interfaces, application logic, and databases into a usable product.', Layers3],
    ['03', 'Product Thinking & System Design', 'Translate real workflows into focused requirements and maintainable systems.', BriefcaseBusiness],
    ['04', 'Data & Applied Computer Vision', 'Explore analytics, face-verification workflows, and technology-assisted experiences.', Cpu],
  ];
  return <section id="focus" className="recognition section-wrap">
    <Reveal className="recognition-intro"><span className="eyebrow">AREAS OF INTEREST</span><h2 className="display">CURIOUS BY<br/><span className="accent">DESIGN.</span></h2><div className="recognition-mark"><Sparkles size={42}/><span>LEARN<br/>BY BUILDING</span></div><p>My interests sit where practical problem-solving, thoughtful engineering, and useful digital products meet.</p></Reveal>
    <div className="recognition-list focus-list"><div className="recognition-list-head"><span>ENGINEERING FOCUS</span><span>WHAT I EXPLORE</span></div>{areas.map(([num,title,copy,Icon],i)=><Reveal as="article" className="focus-row" key={num} delay={i*.05}><span className="award-index">{num}</span><div><h3>{title}</h3><p>{copy}</p></div><Icon size={21}/></Reveal>)}<div className="recognition-foot"><span>PROBLEM-SOLVING · ENGINEERING · PRODUCT</span><span>ALWAYS LEARNING</span></div></div>
  </section>;
}

function CertificationPreview({ credential }) {
  const [failed, setFailed] = useState(false);
  const spriteColumn = credential.previewIndex % 4;
  const spriteRow = Math.floor(credential.previewIndex / 4);
  return <span className={`certification-preview${failed ? ' is-unavailable' : ''}`}>
    <img
      className="certification-preview-image certification-preview-image-sprite"
      src="/Asset/img/certifications-hd-grid.webp"
      alt={`Preview of ${credential.title}`}
      width="2400"
      height="1656"
      loading="lazy"
      decoding="async"
      style={{
        left: `-${spriteColumn * 100}%`,
        top: `-${spriteRow * 100}%`
      }}
      onError={() => setFailed(true)}
    />
    {failed && <span className="certification-preview-fallback">PREVIEW UNAVAILABLE</span>}
  </span>;
}

function Certifications() {
  return <section id="certifications" className="certifications section-wrap" aria-labelledby="certifications-title">
    <Reveal className="certifications-heading">
      <div className="certifications-heading-copy">
        <span className="eyebrow">06 / LEARNING RECORD</span>
        <h2 id="certifications-title">CERTIFICATIONS & BADGES<span className="accent">.</span></h2>
        <p>Course certificates and training badges from learning platforms. Open each record to view its credential details and verification information.</p>
      </div>
      <div className="certification-total"><strong className="display">13</strong><span>PUBLIC<br/>CREDENTIALS</span></div>
    </Reveal>
    <div className="certification-grid">
      {certifications.map((credential, index) => {
        return <Reveal as="article" className="certification-card" key={credential.title} delay={(index % 3) * 0.045}>
          <a className="certification-preview-link" href={credential.url} target="_blank" rel="noopener noreferrer" aria-label={`Open credential preview: ${credential.title}`}>
            <CertificationPreview credential={credential}/>
            <span className="certification-preview-action">OPEN RECORD <ExternalLink size={13}/></span>
          </a>
          <div className="certification-card-content">
            <div className="certification-meta">
              <span className="certification-number display">{String(index + 1).padStart(2, '0')}</span>
              <span className="certification-type">{credential.type}</span>
            </div>
            <p className="certification-platform">{credential.platform}</p>
            <h3>{credential.title}</h3>
            <p className="certification-category">{credential.category}</p>
            <a className="certification-link" href={credential.url} target="_blank" rel="noopener noreferrer" aria-label={`View and verify credential: ${credential.title}`}>VIEW & VERIFY <ArrowUpRight size={15}/></a>
          </div>
        </Reveal>;
      })}
    </div>
    <p className="certification-note">Preview images are from the certificate and badge files. Verification details open on each credential platform.</p>
  </section>;
}

function Breakdown() {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const [cut, setCut] = useState(52);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const titleX = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const leftShare = cut / 100;
  const rightShare = 1 - leftShare;
  const comparisonStyle = {
    '--cut': `${cut}%`,
    '--idea-center': `${cut / 2}%`,
    '--product-center': `${cut + (100 - cut) / 2}%`,
    '--idea-card-width': `${Math.min(58, cut * 0.82)}%`,
    '--product-card-width': `${Math.min(58, (100 - cut) * 0.82)}%`,
    '--idea-scale': String(0.9 + leftShare * 0.1),
    '--product-scale': String(0.9 + rightShare * 0.1),
    '--idea-opacity': String(Math.max(0, Math.min(1, (cut - 8) / 18))),
    '--product-opacity': String(Math.max(0, Math.min(1, (92 - cut) / 18))),
  };
  return <section id="approach" className="breakdown section-wrap" ref={ref} aria-labelledby="breakdown-title">
    <Reveal className="breakdown-copy"><span className="eyebrow">A PRACTICAL BUILDING PROCESS</span><motion.h2 id="breakdown-title" className="display" style={enabled ? { x: titleX } : {}}>FROM IDEA.<br/><span className="accent">TO PRODUCT.</span></motion.h2><p>I start by understanding the real need, then shape the workflow, model the data, build the experience, and test it against how people will actually use it. The four projects below are different outcomes of that same idea-to-product mindset.</p><span className="breakdown-credit">DISCOVERY · SYSTEM DESIGN · ENGINEERING · ITERATION<br/>FROM A CLEAR PROBLEM TO A WORKING PRODUCT</span><div className="product-proof-tags"><span>MOTOLEDGER</span><span>WEALTHPILOT</span><span>ATTENDANCE UTI</span><span>WISATAKU</span></div></Reveal>
    <Reveal className="comparison"><div className="comparison-stage" style={comparisonStyle}><div className="comparison-panel idea-panel"><span className="comparison-label raw-label">01 / THE IDEA</span><div className="idea-board"><div className="idea-board-top"><span><i/>DISCOVERY BOARD</span><span>01—03</span></div><h3>Start with the<br/><em>right question.</em></h3><div className="idea-insights"><div className="idea-insight"><span>01 / PROBLEM</span><strong>What needs to work better?</strong></div><div className="idea-insight"><span>02 / PEOPLE</span><strong>Who will use the solution?</strong></div><div className="idea-insight"><span>03 / OUTCOME</span><strong>A clear, useful workflow</strong></div></div><div className="idea-flow"><span>DISCOVER</span><i/><span>DEFINE</span><i/><span>DESIGN</span></div></div><span className="stage-foot">NEEDS · USERS · REQUIREMENTS</span></div><div className="comparison-final"><div className="comparison-panel product-panel"><span className="comparison-label final-label">02 / THE PRODUCT</span><div className="product-showcase"><div className="product-showcase-top"><div><span>FEATURED BUILD</span><strong>MOTOLEDGER</strong></div><span className="product-status"><i/>PRODUCT PREVIEW</span></div><div className="product-screen"><img src="/Asset/img/projects/motoledger-overview.webp" alt="MotoLedger business management dashboard" loading="lazy"/></div><div className="product-showcase-bottom"><span>BUSINESS OPERATIONS PWA</span><span>01 / 04</span></div></div><span className="stage-foot">DESIGNED · BUILT · TESTED</span></div></div><div className="comparison-divider"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div><input aria-label="Compare the idea and finished product" aria-valuetext={`Idea ${cut} percent, product ${100 - cut} percent`} type="range" min="0" max="100" value={cut} onChange={e => setCut(Number(e.target.value))}/></div><div className="comparison-caption"><span>DRAG TO COMPARE</span><span>IDEA {cut}% · PRODUCT {100 - cut}%</span></div></Reveal>
  </section>;
}

function About() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  return <section id="about" className="about section-wrap" ref={ref}>
    <Reveal className="about-lead"><div><span className="eyebrow">02 / PROFILE & EDUCATION</span><h2 className="display">THINK IN SYSTEMS.<br/>BUILD WITH <span className="accent">PURPOSE.</span></h2></div><p>I’m Firgi Ahmad Suryaman, an Informatics student at Universitas Teknokrat Indonesia. My interests include software engineering, backend and full-stack development, API and database design, and product development. I enjoy turning real needs into practical digital solutions through structured problem analysis, system design, implementation, testing, and continuous improvement.</p></Reveal>
    <div className="studio-grid">
      <Reveal className="education-panel"><h3 className="panel-heading">EDUCATION & TECHNICAL TOOLKIT</h3><p className="eyebrow accent">EDUCATION</p><div className="education-row"><strong>Universitas Teknokrat Indonesia</strong><span>INFORMATICS</span><p>Current student · Informatics study programme.</p></div><p className="eyebrow accent skills-heading">AREAS I’M BUILDING IN</p><div className="skill-tags">{skills.map(s => <span key={s}>{s}</span>)}</div><div className="software-row"><span>PRODUCT</span><span>BACKEND</span><span>DATABASE</span><span>COMPUTER VISION</span></div></Reveal>
      <div className="process-panel"><Reveal><h3 className="panel-heading">FROM IDEA TO DELIVERY</h3></Reveal><div className="process-list"><div className="process-track"><motion.div style={{ scaleY: enabled ? scrollYProgress : 1 }}/></div>{processSteps.map(([num, title, text], i) => <Reveal key={num} className="process-row" delay={i * 0.035}><span className="process-num display">{num}</span><span className="process-node"/><div><h4>{title}</h4><p>{text}</p></div></Reveal>)}</div></div>
      <Reveal className="quote-panel"><span className="quote-mark display">“</span><blockquote>Good ideas<br/>become <em>useful products</em><br/>when the problem<br/>is understood.</blockquote><span className="handwriting">Firgi</span><div className="quote-bottom">DISCOVER CLEARLY.<br/>BUILD WITH PURPOSE.<span className="quote-symbol" aria-hidden="true">✳</span></div></Reveal>
    </div>
  </section>;
}
function Journey() {
  const [open, setOpen] = useState(0);
  return <section id="journey" className="journey section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">03 / SELECTED BUILDS</span><h2>LEARNING BY BUILDING<span className="accent">.</span></h2></div><a className="text-link" href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer">GITHUB PROFILE<ExternalLink size={16}/></a></Reveal>
    <div className="journey-grid"><div className="experience-list">{journeyItems.map((item, i) => <Reveal className={`experience-row ${open === i ? 'is-open' : ''}`} key={item.title}><button aria-expanded={open === i} aria-controls={`journey-${i}`} onClick={() => setOpen(open === i ? null : i)}><span className="experience-date">PROJECT 0{i + 1}</span><span><h3>{item.title}</h3><span className="experience-place">{item.place}</span></span>{open === i ? <Minus size={18}/> : <Plus size={18}/>}</button><AnimatePresence initial={false}>{open === i && <motion.div id={`journey-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{item.text}</p></motion.div>}</AnimatePresence></Reveal>)}</div>
      <Reveal className="awards-panel"><p className="eyebrow">HOW I APPROACH THE WORK</p><h3 className="display">CLEAR THINKING.<br/><span className="accent">USEFUL</span><br/>OUTCOMES.</h3><div className="award-list"><div><span>01</span><span>Start with users<small>Understand the actual workflow</small></span><Code2 size={19}/></div><div><span>02</span><span>Build the foundation<small>Keep data, logic, and access clear</small></span><Layers3 size={19}/></div><div><span>03</span><span>Improve with evidence<small>Test, learn, and refine</small></span><Cpu size={19}/></div></div></Reveal></div>
  </section>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const send = async e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hello Firgi,\n\nI'm ${data.get('name')}.\nTopic: ${data.get('type')}\n\n${data.get('message')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
      window.prompt('Copy this project brief and send it through your preferred contact channel:', text);
    }
  };
  return <section id="contact" className="contact section-wrap">
    <div className="contact-grid"><Reveal className="contact-intro"><span className="eyebrow">04 / YOUR NEXT IDEA</span><h2 className="display">LET’S BUILD<br/>SOMETHING<span className="accent">.</span></h2><p>Have a product idea, a technical challenge, or an opportunity to collaborate? I’d be glad to hear what you’re building.</p><Magnetic href="mailto:firgiahmad752@gmail.com" className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>START A CONVERSATION</Magnetic></Reveal>
      <Reveal className="contact-links" delay={0.1}><a href="mailto:firgiahmad752@gmail.com"><Mail/><span><small>EMAIL</small>firgiahmad752@gmail.com</span><ArrowUpRight size={16}/></a><a href="https://www.instagram.com/_firgiahmad?jplx=a2tuNHg5MTBndmR5&utm_source=qr" target="_blank" rel="noopener noreferrer"><Globe2/><span><small>INSTAGRAM</small>@_firgiahmad</span><ArrowUpRight size={16}/></a><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><Github/><span><small>GITHUB</small>firgiahmadsuryaman</span><ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/firgi-ahmad-suryaman-37a00328b/" target="_blank" rel="noopener noreferrer"><Linkedin/><span><small>LINKEDIN</small>Firgi Ahmad Suryaman</span><ArrowUpRight size={16}/></a><div><GraduationCap/><span><small>EDUCATION</small>Universitas Teknokrat Indonesia · Informatics</span></div></Reveal>
      <Reveal className="contact-reel" delay={0.2}><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer"><div className="reel-screen"><span className="reel-screen-top">FIRGI AHMAD<span>SOFTWARE / PRODUCT</span></span><div className="reel-graphic"><Code2 size={42}/><span>BUILD<br/><b>WITH PURPOSE.</b></span></div><span className="play-circle"><ArrowUpRight size={18}/></span></div><span className="reel-caption">FROM IDEA TO PRODUCT · FOUR SELECTED BUILDS.</span></a></Reveal></div>
    <Reveal><details className="project-brief"><summary>Tell me about your idea <Plus size={19}/></summary><form onSubmit={send}><label>Your name<input name="name" required placeholder="Name or organization" autoComplete="name" maxLength="100"/></label><label>Project topic<select name="type"><option>Software / Web Application</option><option>Business Workflow</option><option>Dashboard / Analytics</option><option>AI / Automation</option><option>Technical Collaboration</option><option>Other</option></select></label><label className="brief-message">Tell me about it<textarea name="message" required rows="3" placeholder="Share the problem, goal, and what you have in mind…" maxLength="3000"/></label><button className="solid-button" type="submit">Copy project brief <Send size={17}/></button><p className="form-note" role="status">{copied ? 'Brief copied. Open GitHub or your preferred contact channel and paste it into your message.' : 'Your brief stays in this browser and is copied to your clipboard; it is not sent automatically.'}</p></form></details></Reveal>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [renderMode, setRenderMode] = useState('final');
  const [shot, setShot] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const enabled = useContext(MotionContext);
  const previousRef = useRef(null);
  const activeShot = project.type === 'render' ? project.renders?.[shot] : null;
  const embedType = activeShot?.video ? 'youtube' : activeShot?.drive ? 'drive' : project.type;
  const embedMedia = activeShot?.video || activeShot?.drive?.match(/\/d\/([^/]+)/)?.[1] || project.media;
  const isVideo = ['youtube', 'drive'].includes(embedType);
  const availableModes = [['layout', 'Layout'], ['solid', 'Solid'], ['material', 'Material'], ['lighting', 'Lighting'], ['final', 'Final']].filter(([mode]) => activeShot?.[mode]);
  const effectiveMode = activeShot?.[renderMode] ? renderMode : availableModes[0]?.[0];
  const gallery = project.gallery?.length ? project.gallery : [project.image].filter(Boolean);
  const rendered = activeShot?.[effectiveMode] || activeShot?.image || gallery[galleryIndex] || project.image;
  const sourceUrl = project.url || (embedType === 'youtube' ? `https://www.youtube.com/watch?v=${embedMedia}` : embedType === 'drive' ? `https://drive.google.com/file/d/${embedMedia}/view` : '');
  useEffect(() => {
    previousRef.current = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    const listener = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const nodes = [...ref.current.querySelectorAll('button, a[href], input, select, textarea, iframe')].filter(n => !n.disabled && n.getClientRects().length);
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', listener);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', listener); previousRef.current?.focus?.(); };
  }, [onClose]);
  useEffect(() => {
    if (!isVideo) return;
    const timer = setTimeout(() => { if (!mediaLoaded) setMediaFailed(true); }, 14000);
    return () => clearTimeout(timer);
  }, [mediaLoaded, isVideo, embedMedia]);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex="-1" initial={enabled ? { y: 45, scale: 0.97 } : false} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dialog-heading"><span className="eyebrow">{project.category} {project.year && ` / ${project.year}`}</span><button onClick={onClose} className="icon-button" aria-label="Close project"><X/></button></div>
      <div className={`dialog-media ${!isVideo ? 'still' : ''}`}>
        {isVideo ? <>{!mediaLoaded && <div className="media-loading" role="status">{mediaFailed ? <><p>Preview could not be loaded.</p><a className="outline-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">Open source <ExternalLink size={14}/></a></> : <><span className={enabled ? 'loading-ring' : 'loading-ring paused'}/><p>Loading project video…</p></>}</div>}<iframe key={embedMedia} src={embedType === 'youtube' ? `https://www.youtube-nocookie.com/embed/${embedMedia}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${embedMedia}/preview`} title={project.title} width="1280" height="720" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => { setMediaLoaded(true); setMediaFailed(false); }} onError={() => setMediaFailed(true)}/></> : <MediaImage src={rendered} alt={`${project.title} project preview`} priority/>}
      </div>
      {!isVideo && gallery.length > 1 && <div className="project-gallery-controls" aria-label="Project screenshots">{gallery.map((src, i) => <button key={src} className={galleryIndex === i ? 'selected' : ''} onClick={() => setGalleryIndex(i)} aria-label={`View screenshot ${i + 1}`} aria-pressed={galleryIndex === i}><img src={src} alt="" loading="lazy"/></button>)}</div>}
      {project.type === 'render' && availableModes.length > 0 && <div className="render-controls"><div role="group" aria-label="Render stage">{availableModes.map(([mode, label]) => <button key={mode} className={effectiveMode === mode ? 'selected' : ''} onClick={() => setRenderMode(mode)} aria-pressed={effectiveMode === mode}>{label}</button>)}</div>{project.renders?.length > 1 && <div className="shot-controls"><button className="icon-button" aria-label="Previous shot" onClick={() => { setMediaLoaded(false); setMediaFailed(false); setShot((shot - 1 + project.renders.length) % project.renders.length); }}><ChevronLeft/></button><span>SHOT {shot + 1} / {project.renders.length}</span><button className="icon-button" aria-label="Next shot" onClick={() => { setMediaLoaded(false); setMediaFailed(false); setShot((shot + 1) % project.renders.length); }}><ChevronRight/></button></div>}</div>}
      <div className="dialog-description"><div><h2 id="dialog-title">{project.title}</h2>{project.role && <span className="accent">{project.role}</span>}<p>{project.description}</p>{project.details && <p className="project-detail-note">{project.details}</p>}{project.stack?.length > 0 && <div className="skill-tags dialog-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div>}</div>{sourceUrl && <a className="outline-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">{project.sourceLabel || 'Open project'} <ExternalLink size={15}/></a>}</div>
      {!sourceUrl && <p className="embed-note">Project preview and public demo link have not been supplied yet.</p>}
    </motion.div>
  </motion.div>;
}

function App() {
  const reduced = useReducedMotion();
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem('firgi-motion') !== 'off'; } catch { return true; } });
  const enabled = motionOn && !reduced;
  const [project, setProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  const toggle = () => { setMotionOn(!motionOn); try { localStorage.setItem('firgi-motion', motionOn ? 'off' : 'on'); } catch {} };
  const close = useCallback(() => setProject(null), []);
  return <MotionContext.Provider value={enabled}>
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'} transition={{ ease: EASE }}>
      <a className="skip-link" href="#portfolio">Skip to projects</a>
      <motion.div className="reading-progress" style={{ scaleX: enabled ? progress : scrollYProgress }}/>
      <Header enabled={enabled} onToggle={toggle}/>
      <main>
        <Hero/>
        <section className="cv-promo section-wrap" aria-labelledby="cv-promo-title">
          <div className="cv-promo-copy">
            <span className="eyebrow">FREE CV BUILDER / OPEN TO EVERYONE</span>
            <h2 id="cv-promo-title">CREATE YOUR CV ONLINE<br/>BE READY TO APPLY<span className="accent">.</span></h2>
            <p>Create a professional CV for free using pre-filled fresh graduate and professional examples. Choose an ATS-friendly or modern template, switch the interface between Indonesian and English on the same page, preview your A4 document, and export it as a PDF—no registration required.</p>
            <a className="cv-promo-link" href="/buat-cv-gratis/">START BUILDING YOUR FREE CV <ArrowUpRight size={17}/></a>
          </div>
          <div className="cv-promo-features">
            <span><b>01</b> PRE-FILLED FRESH GRADUATE & PROFESSIONAL EXAMPLES</span>
            <span><b>02</b> 4 CV TEMPLATES · ATS CLASSIC & MODERN</span>
            <span><b>03</b> INDONESIAN & ENGLISH INTERFACE</span>
            <span><b>04</b> A4 PREVIEW · FREE PDF EXPORT</span>
            <span><b>05</b> NO LOGIN · DATA STORED IN YOUR BROWSER</span>
          </div>
        </section>
        <ToolsPromo/>
        <Portfolio onProject={setProject}/>
        <ArticlesPreview/>
        <Recognition/>
        <Certifications/>
        <Breakdown/>
        <About/>
        <Journey/>
        <Contact/>
      </main>
      <footer className="footer"><a className="wordmark footer-wordmark" href="#home" aria-label="Firgi Ahmad, home"><img className="brand-symbol" src="/Asset/img/fa-monogram.svg" alt="" width="34" height="26"/><span className="brand-name">FIRGI AHMAD</span></a><span>© {new Date().getFullYear()} FIRGI AHMAD SURYAMAN. BUILT WITH PURPOSE.</span><div><a href="https://github.com/firgiahmadsuryaman" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/firgi-ahmad-suryaman-37a00328b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="/artikel/" aria-label="Articles"><BookOpen size={17}/></a><a href="/tools/" aria-label="Tools">TOOLS</a><a href="#contact" aria-label="Contact"><ArrowUpRight size={18}/></a></div></footer>
      <AnimatePresence>{project && <ProjectDialog key={project.title} project={project} onClose={close}/>}</AnimatePresence>
    </MotionConfig>
  </MotionContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
