import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import * as motion from 'framer-motion/m';
import { MotionConfig, LayoutGroup, LazyMotion, useReducedMotion } from 'framer-motion';
import '@fontsource-variable/geist';
import '@fontsource-variable/space-grotesk';
import { useDesktopMotion, paletteTransition } from './motionMode';
import Instrument, { Magnet, Reveal } from './Instrument';
import { archive, projects } from './projects';
import './style.css';
import Architecture from './Architecture';
import './cases.css';
import { Expand, GalleryProvider } from './Gallery';
import Services from './Services';
import './studio.css';
import Credentials from './Credentials';

const asset = (name) => import.meta.env.BASE_URL + name;
const home = import.meta.env.BASE_URL;
const certifications = home + 'certifications/';
const onCertifications = document.body.dataset.page === 'certifications';

const caseProject = projects.find(item => item.id === document.body.dataset.page);
const editorialFooter = document.getElementById('end');
const subpage = Boolean(editorialFooter) || onCertifications || Boolean(caseProject);

function Resume({ compact = false }) {
  return <Magnet className={compact ? 'resume' : 'resume button'} href={asset('Mitansh-Dev-Resume.pdf')}
    download="Mitansh-Dev-Resume.pdf" aria-label="Download résumé (PDF)">
    {compact ? 'Résumé' : 'Download résumé'} ↓
  </Magnet>;
}

if (!subpage && window.location.hash === '#credentials') {
  window.location.replace(certifications);
}

const github = 'https://github.com/Mitansh-09';
const linkedin = 'https://www.linkedin.com/in/mitansh-dev-b07382372/';
const email = 'mitanshdev08@gmail.com';
const filters = ['All work', 'Systems', 'Web apps', 'Applied AI'];

function Outbound({ href, children, className = '' }) {
  return <Magnet className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </Magnet>;
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const open = Boolean(project);
  useEffect(() => {
    const element = dialog.current;
    if (open && !element.open) {
      element.showModal();
      closeButton.current.focus();
    }
    document.body.classList.toggle('dialog-open', open);
    return () => { document.body.classList.remove('dialog-open'); };
  }, [open]);

  return <dialog ref={dialog} aria-labelledby="project-dialog-title" onClose={onClose}
    onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
    {project && <motion.div className="dialog-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <div className="dialog-top">
        <span className="kicker">{project.type}</span>
        <button ref={closeButton} type="button" onClick={() => dialog.current.close()} aria-label="Close project details">×</button>
      </div>
      <motion.h2 layoutId={project.id} id="project-dialog-title">{project.name}</motion.h2>
      <p className="dialog-lead">{project.summary}</p>
      {project.detail.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <Expand id={project.id} />
      <ProjectLinks project={project} />
    </motion.div>}
  </dialog>;
}

function ProjectLinks({ project }) {
  return (
      <div className="dialog-links">
        <Outbound href={project.live} className="button primary">{project.liveLabel || 'Open live demo'}</Outbound>
        <Outbound href={project.repo}>Source on GitHub</Outbound>
        {project.proof && <Outbound href={project.proof[1]}>{project.proof[0]}</Outbound>}
      </div>
  );
}

function CaseStudy({ project }) {
  return <article className="case shell">
    <a className="kicker" href={home + '#work'}>← Selected work</a>
    <h1><Reveal>{project.name}<span className="accent">.</span></Reveal></h1>
    <p className="lead">{project.summary}</p>
    <div className="label">{project.stack.join(' / ')}</div>
    <ProjectLinks project={project} />
    <aside className="evidence">
      <span className="label">{project.id === 'sanskrit' ? 'Dataset' : 'Test result'}</span>
      <p>{project.evidence[0]}</p>
      <Outbound href={project.evidence[1]}>{project.id === 'sanskrit' ? 'View dataset notes' : 'Read the test'}</Outbound>
    </aside>
    <Architecture id={project.id} />
    <div className="case-copy">
      <div>
        <h2>What I built</h2>
        {project.detail.map(text => <p key={text}>{text}</p>)}
      </div>
      <ProjectImage project={project} />
    </div>
      {project.id === 'undo' && <figure className="dialog-video">
        <video controls playsInline preload="none" poster={asset('previews/undoweb-recovery.webp')} width="566" height="820" aria-label="UndoWeb recovery walkthrough" aria-describedby="undo-video-description">
          <source src={asset('undoweb-recovery.mp4')} type="video/mp4" />
          <a href={asset('undoweb-recovery.mp4')}>Open the recovery video</a>
        </video>
        <figcaption id="undo-video-description">The shuttle times out. UndoWeb checks the original request and confirms the booking. The cancellation review shows a simulated $276 refund. The trip receipt shows which bookings went through.</figcaption>
      </figure>}
      {project.id === 'queue' && <div className="dialog-images">
        <figure><Expand id="queue" slide={1} className="photo"><img loading="lazy" decoding="async" src={asset('previews/queuewise-customer.webp')} alt="QueueWise customer view with token 1 waiting" width="1150" height="650" /></Expand><figcaption>Customer view · token 1 waiting</figcaption></figure>
        <figure><Expand id="queue" slide={2} className="photo"><img loading="lazy" decoding="async" src={asset('previews/queuewise-staff.webp')} alt="QueueWise staff view showing the same token marked arrived" width="1150" height="590" /></Expand><figcaption>Staff view · token 1 checked in</figcaption></figure>
      </div>}
  </article>;
}

function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const handle = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(handle);
  }, []);
  return <time>{time.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' })} IST</time>;
}

function Hero() {
  return <section className="hero shell">
    <div className="intro">
      <div className="label flex items-center gap-3"><i />Chennai, IN · <Clock /></div>
      <h1><Reveal>Mitansh</Reveal> <Reveal>Dev<span className="accent">.</span></Reveal></h1>
      <p><strong>I build software for real-world problems.</strong></p>
      <p>I’m a Software Developer at <strong>Madras High Court</strong>, building public-facing judicial systems. I also build full-stack apps and AI tools, and help businesses design, launch and maintain their websites.</p>
      <div className="hero-actions">
        <Magnet className="button primary" href="#services">Start a project ↘</Magnet>
        <Resume />
      </div>
    </div>
    <Instrument />
  </section>;
}

function ProjectImage({ project }) {
  const src = project.id === 'drive' ? 'drivelegal-preview.jpg' : 'project-previews/' + project.id + '.jpg';
  const preview = project.slug ? asset('previews/' + project.id + '.webp') : asset(src);
  return <Expand id={project.id} className="photo"><img src={preview} alt={project.name + ' interface'} loading="lazy" decoding="async"
    width={project.id === 'drive' ? 830 : 1280} height={project.id === 'drive' ? 730 : 720} /></Expand>;
}

function Preview({ project }) {
  return <motion.div className="preview" key={project.id} initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }} transition={{ duration: .42, ease: [.16, 1, .3, 1] }}
   >
    <motion.div className="visual" initial={false} animate={{ scale: 1.035 }} whileHover={{ scale: 1 }}>
      <ProjectImage project={project} />
    </motion.div>
    <p>{project.summary}</p>
    <div className="label">{project.stack.join(' / ')}</div>
    <Outbound href={project.live}>{project.liveLabel || 'Live demo'}</Outbound>
  </motion.div>;
}

function Work({ onDetails }) {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, select] = useState(projects[0]);
  const visible = filter === filters[0] ? projects : projects.filter(project => project.type === filter);
  return <section id="work" className="shell block-section">
    <div className="section-head">
      <h2><Reveal>Selected work</Reveal></h2>
      <div className="filters">{filters.map(item =>
        <button key={item} aria-pressed={filter === item} onClick={() => {
          setFilter(item);
          select(projects.find(project => item === filters[0] || project.type === item));
        }}>{item}</button>)}</div>
    </div>
    <div className="index">
      <div>{visible.map(project => {
        const Row = project.slug ? motion.a : motion.button;
        const action = project.slug
          ? { href: home + 'projects/' + project.slug + '/' }
          : { onClick: () => { select(project); onDetails(project); } };
        return <Row {...action} layout="position" key={project.id} className="row" whileHover={{ x: 5 }}
          data-active={project === selected} onMouseEnter={() => select(project)} onFocus={() => select(project)}>
          <span aria-hidden="true" className="label">0{projects.indexOf(project) + 1}</span>
          <motion.span layoutId={project.id}>{project.name}</motion.span>
          <span className="label category">{project.type}</span><span aria-hidden="true">↗</span>
        </Row>;
      })}</div>
      <Preview project={selected} />
    </div>
    <div>
      <details className="archive">
        <summary>More live projects <span aria-hidden="true">+</span></summary>
        <ul>{archive.map(([name, href]) => <li key={name}><Expand id={name.toLowerCase().replaceAll(' ', '-')}>
          <img src={asset(`project-previews/${name.toLowerCase().replaceAll(' ', '-')}.jpg`)} alt="" loading="lazy" decoding="async" />
          </Expand><Outbound href={href}><span className="archive-title">{name}</span>
        </Outbound></li>)}</ul>
      </details>
    </div>
  </section>;
}

function Experience() {
  const matrix = {
    Frontend: 'React / Next.js / Redux / Tailwind CSS / JavaScript / TypeScript',
    Backend: 'Node.js / FastAPI / PostgreSQL / Supabase / Cloudflare Workers',
    'Applied AI': 'Python / PyTorch / LangGraph / Embeddings / Retrieval',
  };
  const [area, setArea] = useState('Frontend');
  return <section id="experience" className="shell experience" aria-labelledby="experience-title">
    <div className="section-head">
      <h2 id="experience-title"><Reveal>Craft &amp; experience</Reveal></h2>
    </div>
    <div className="stack">
      <div className="filters">{Object.keys(matrix).map(key =>
        <button key={key} aria-pressed={key === area} onClick={() => setArea(key)}>{key}</button>)}</div>
      <motion.p key={area} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} aria-live="polite">{matrix[area]}</motion.p>
    </div>
    <motion.article className="experience-row" initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }}>
      <div className="experience-meta">
        <p className="kicker">Dec 2026 – Present</p>
        <h3>Madras High Court</h3>
        <p>Software Developer · Chennai</p>
      </div>
      <div className="experience-content">
        <h4>Document Management System</h4>
        <p>I test the dashboard and document search across search scopes, case types, filters, sorting, and pagination. I document the steps and expected results so the engineering team can reproduce each finding.</p>
        <p><strong>QA example · Search pagination.</strong> After advancing to page two, I confirmed that the results changed while the URL still pointed to page one. I documented how to reproduce the mismatch and recommended keeping the URL in sync so a refreshed or shared link returns to the same results page.</p>
        <h4>e-Visitor Pass</h4>
        <p>On my first end-to-end software project, I helped the Phase 3 eCourts team ship the online one-day pass application. Visitors can submit their details before arriving at court, and the form shows the case or appointment fields relevant to their visit. After launch, I fixed critical production bugs, including an email delivery failure that prevented visitors from receiving pass emails.</p>
        <Outbound href="https://mhc.tn.gov.in/judis/clists/clists-madras/causelists/pdf/cause_03122026.pdf#page=7">Official launch notice</Outbound>
      </div>
    </motion.article>
    <motion.article className="experience-row" initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true }}>
      <div className="experience-meta">
        <p className="kicker">Apr – Oct 2026</p>
        <h3>Zorvyn FinTech</h3>
        <p>Frontend Developer Intern</p>
      </div>
      <div className="experience-content"><p>I built production interfaces with Next.js and Redux and reviewed code with the engineering team.</p></div>
    </motion.article>
    <div className="recognition-summary" id="credentials">
      <h3>Recognition</h3>
      <div>
        <p>Meta PyTorch OpenEnv finalist with SanskritEnv · Qualified prototype at AI for Bharat</p>
        <a href={certifications}>View all certifications →</a>
      </div>
    </div>
    <section className="background-grid" aria-labelledby="education-title">
        <h3 id="education-title">Education</h3>
        <ul>
          <li><strong>IIT Madras</strong><span>BS in Data Science and Applications · Expected 2029</span></li>
          <li><strong>Scaler School of Technology</strong><span>BS in Computer Science and AI · Expected 2029</span></li>
        </ul>
    </section>
  </section>;
}

function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.dataset.palette === 'light');

  useEffect(() => {
    const sync = () => setLight(document.documentElement.dataset.palette === 'light');
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {attributes:true, attributeFilter:['data-palette']});
    sync();
    return () => observer.disconnect();
  }, []);
  function toggleTheme() {
    document.documentElement.dataset.manual = 'true';
    const nextLight = !light;
    const theme = nextLight ? 'light' : 'dark';
    document.documentElement.dataset.palette = theme;
    document.querySelector('meta[name="theme-color"]').content = nextLight ? '#f7f5ef' : '#0a0a0a';
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The current page still switches when browser storage is disabled.
    }
    setLight(nextLight);
  }

  return <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={light} onClick={toggleTheme}>
    <span aria-hidden="true">{light ? '☀' : '☾'}</span>
  </button>;
}

function Navigation() {
  const [active, setActive] = useState('');
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    if (subpage) return;
    const sections = ['work', 'services', 'experience', 'contact'].map(id => document.getElementById(id));
    function update() {
      setCompact(window.scrollY > 48);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom ? 'contact' : sections.filter(el => el.getBoundingClientRect().top <= 135).at(-1)?.id || '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <motion.header className="header" initial={false} animate={{ y: compact ? -8 : 0 }}>
    <nav className="shell nav" aria-label="Main navigation">
      <a href={subpage ? home : "#top"} className="wordmark">mitansh<span>.</span>dev</a>
      <div className="nav-links">
        {['Work', 'Services', 'Experience', 'About', 'Blog', 'Certifications', 'Contact'].map(label => {
          const id = label.toLowerCase();
          const isPage = ['certifications','blog','about'].includes(id);
          const current = isPage ? document.body.dataset.page === id : caseProject ? id === "work" : active === id;
          const section = subpage && id !== 'contact' ? home + '#' + id : '#' + id;
          return <a key={id} className={id === "experience" ? "experience-link" : undefined} href={isPage ? home + id + '/' : section}
            aria-current={current ? (isPage ? 'page' : 'location') : undefined}>
            {isPage && id === 'certifications' ? <><span className="long-name">Certifications</span><span className="short-name">Certs</span></> : label}
            {current && <motion.i layoutId="active-section" />}
          </a>;
        })}
      </div>
      <div className="nav-actions">
        <Outbound href={github} className="nav-outbound">GitHub</Outbound>
        <Resume compact />
        <ThemeToggle />
      </div>
    </nav>
    <motion.div className="nav-rule" animate={{ opacity: compact ? 1 : 0 }} />
    <div className="scroll-progress" aria-hidden="true" />
  </motion.header>;
}

function Footer() {
  return (
    <footer id="contact" className="contact-band">
      <div className="shell contact">
        <h2><Reveal>Let’s talk<span className="accent">.</span></Reveal></h2>
        <Outbound href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`} className="email">{email}</Outbound>
        <div className="footer-links"><a href={home + "#experience"}>Experience</a><a href={home + "about/"}>About</a><a href={home + "blog/"}>Blog</a><Outbound href={github}>GitHub</Outbound><Outbound href={linkedin}>LinkedIn</Outbound><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
        <p className="footer-name">Mitansh Dev · Chennai, India</p>
      </div>
    </footer>
  );
}

function App() {
  const desktop = useDesktopMotion();
  const [project, setProject] = useState(null);
  useEffect(() => {
    // Fragment navigation can run before React has mounted the target.
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const id = requestAnimationFrame(() => target.scrollIntoView({block:'start', behavior:'instant'}));
    return () => cancelAnimationFrame(id);
  }, []);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || subpage) return;
    if (!desktop) {
      const services = document.getElementById('services');
      const dawn = paletteTransition();
      const update = () => dawn(services.getBoundingClientRect().top <= innerHeight * .64);
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }
    let dispose;
    let cancelled = false;
    const frame = requestAnimationFrame(() => {
      import('./scroll').then(({ setupScroll }) => {
        if (!cancelled) dispose = setupScroll();
      }).catch(error => console.warn('Using native scrolling', error));
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      dispose?.();
    };
  }, [reduced, desktop]);

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <div id="top" aria-hidden="true" />
    <Navigation />
    {!editorialFooter && <main id="main">
      {caseProject ? <CaseStudy project={caseProject} /> : onCertifications ? <Credentials /> : <>
        <Hero />
        <Work onDetails={setProject} />
        <Services email={email} />
        <Experience />
      </>}
    </main>}
    {editorialFooter ? createPortal(<Footer />, editorialFooter) : <Footer />}
    <ProjectDialog project={project} onClose={() => setProject(null)} />
  </>;
}

const features = () => import('./scrollFeatures').then(module => module.default);

createRoot(document.getElementById('root')).render(<LazyMotion features={features}><MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 300, damping: 30 }}><LayoutGroup><GalleryProvider><App /></GalleryProvider></LayoutGroup></MotionConfig></LazyMotion>);
