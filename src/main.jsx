import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import { archive, projects } from './projects';
import './style.css';

const asset = (name) => import.meta.env.BASE_URL + name;
const github = 'https://github.com/Mitansh-09';
const linkedin = 'https://www.linkedin.com/in/mitansh-dev-b07382372/';
const email = 'mitanshdev09@gmail.com';
const filters = ['All work', 'Systems', 'Web apps', 'Applied AI'];

function trackPointer(event) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const surface = event.currentTarget;
  const bounds = surface.getBoundingClientRect();
  surface.style.setProperty('--pointer-x', Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)));
  surface.style.setProperty('--pointer-y', Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)));
}

function clearPointer(event) {
  event.currentTarget.style.removeProperty('--pointer-x');
  event.currentTarget.style.removeProperty('--pointer-y');
}

function Outbound({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </a>;
}

function ProjectVisual({ project }) {
  switch (project.graphic) {
    case 'recovery':
      return <div className="card-visual visual-recovery" aria-hidden="true">
        <div className="recovery-diagram">
          <div><span className="signal confirmed" />Hotel <b>Confirmed</b></div>
          <div><span className="signal pending" />Shuttle <b>Status check</b></div>
          <div><span className="signal failed" />Event <b>Unavailable</b></div>
        </div>
      </div>;
    case 'queue':
      return <div className="card-visual visual-queue">
        <img src={asset('queuewise-customer.webp')} alt="QueueWise customer screen showing token 1 in the live queue" width="1150" height="650" loading="lazy" decoding="async" />
      </div>;
    default:
      return <div className={`card-visual mini-visual visual-${project.graphic}`} aria-hidden="true">
        <span>{{
          sanskrit: 'अ',
          resume: 'CV',
          pixel: 'PX',
          notes: '[1]',
          drive: '§',
          medvault: '+',
        }[project.graphic]}</span>
      </div>;
  }
}

function ProjectCard({ project, onDetails, order }) {
  return <article className={`project-card project-${project.id}`} style={{ '--card-order': order }}
    onPointerMove={trackPointer} onPointerLeave={clearPointer}>
    <ProjectVisual project={project} />
    <div className="card-body">
      <div className="card-title"><h3>{project.name}</h3><span className="project-type">{project.type}</span></div>
      <p>{project.summary}</p>
      <ul className="tech-list" aria-label="Technologies">
        {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
      <div className="card-links">
        <button type="button" onClick={() => onDetails(project)} aria-label={`View details for ${project.name}`}>Project details <span aria-hidden="true">→</span></button>
        <Outbound href={project.live}>{project.liveLabel || 'Live demo'}</Outbound>
      </div>
    </div>
  </article>;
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
    {project && <div className="dialog-content">
      <div className="dialog-top">
        <span className="kicker">{project.type}</span>
        <button ref={closeButton} type="button" onClick={() => dialog.current.close()} aria-label="Close project details">×</button>
      </div>
      <h2 id="project-dialog-title">{project.name}</h2>
      <p className="dialog-lead">{project.summary}</p>
      {project.detail.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {project.id === 'undo' && <figure className="dialog-video">
        <video controls playsInline preload="none" poster={asset('undoweb-recovery.jpg')} width="566" height="820" aria-label="UndoWeb recovery walkthrough" aria-describedby="undo-video-description">
          <source src={asset('undoweb-recovery.mp4')} type="video/mp4" />
          <a href={asset('undoweb-recovery.mp4')}>Open the recovery video</a>
        </video>
        <figcaption id="undo-video-description">The shuttle times out. UndoWeb checks the original request and confirms the booking. The cancellation review shows a simulated $276 refund. The trip receipt shows which bookings went through.</figcaption>
      </figure>}
      {project.id === 'queue' && <div className="dialog-images">
        <figure><img src={asset('queuewise-customer.webp')} alt="QueueWise customer view with token 1 waiting" width="1150" height="650" /><figcaption>Customer view · token 1 waiting</figcaption></figure>
        <figure><img src={asset('queuewise-staff.webp')} alt="QueueWise staff view showing the same token marked arrived" width="1150" height="590" /><figcaption>Staff view · token 1 checked in</figcaption></figure>
      </div>}
      <div className="dialog-links">
        <Outbound href={project.live} className="button primary">{project.liveLabel || 'Open live demo'}</Outbound>
        <Outbound href={project.repo}>Source on GitHub</Outbound>
        {project.proof && <Outbound href={project.proof[1]}>{project.proof[0]}</Outbound>}
      </div>
    </div>}
  </dialog>;
}

function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="kicker role"><span /> Software developer · Chennai, India</p>
      <h1 id="hero-title"><span>Mitansh</span> <em>Dev.</em></h1>
      <p className="hero-intro">I work on public-facing software at <strong>Madras High Court</strong> and build web systems and applied AI projects.</p>
      <div className="hero-actions">
        <a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a>
        <a className="byline-link" href="#experience">Experience <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <div className="hero-stage" onPointerMove={trackPointer} onPointerLeave={clearPointer}>
      <div className="hero-art">
        <img src={asset('hero-sculpture.webp')} alt="" width="1060" height="1325" fetchPriority="high" />
        <div className="hero-orbits" aria-hidden="true"><i /><i /></div>
      </div>
    </div>
  </section>;
}

function Work({ onDetails }) {
  const [filter, setFilter] = useState(filters[0]);
  const visible = filter === filters[0] ? projects : projects.filter((project) => project.type === filter);
  return <section id="work" className="work-band" aria-labelledby="work-title">
    <div className="shell work-inner">
      <div className="section-head">
        <h2 id="work-title">Selected <em>work.</em></h2>
        <div className="filters" aria-label="Filter projects">
          {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className={`projects-grid ${filter === filters[0] ? 'all-projects' : ''}`}>
        {visible.map((project, order) => <ProjectCard key={`${filter}-${project.id}`} project={project} order={order} onDetails={onDetails} />)}
      </div>
      <details className="archive">
        <summary>More live projects <span aria-hidden="true">+</span></summary>
        <ul>{archive.map(([name, href]) => <li key={name}><Outbound href={href}>{name}</Outbound></li>)}</ul>
      </details>
    </div>
  </section>;
}

function Experience() {
  return <section id="experience" className="shell experience" aria-labelledby="experience-title">
    <div className="section-head">
      <h2 id="experience-title">Work <em>experience.</em></h2>
    </div>
    <article className="experience-row" data-reveal>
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
    </article>
    <article className="experience-row" data-reveal>
      <div className="experience-meta">
        <p className="kicker">Apr – Oct 2026</p>
        <h3>Zorvyn FinTech</h3>
        <p>Frontend Developer Intern</p>
      </div>
      <div className="experience-content"><p>I built production interfaces with Next.js and Redux and reviewed code with the engineering team.</p></div>
    </article>
    <div className="background-grid">
      <section aria-labelledby="recognition-title" data-reveal>
        <h3 id="recognition-title">Recognition</h3>
        <ul>
          <li><strong>Meta PyTorch OpenEnv Hackathon</strong><span>Finalist with SanskritEnv</span></li>
          <li><strong>AI for Bharat Hackathon</strong><span>Selected for the 2026 prototype development phase</span></li>
        </ul>
      </section>
      <section aria-labelledby="education-title" data-reveal>
        <h3 id="education-title">Education</h3>
        <ul>
          <li><strong>IIT Madras</strong><span>BS in Data Science and Applications · Expected 2029</span></li>
          <li><strong>Scaler School of Technology</strong><span>BS in Computer Science and AI · Expected 2029</span></li>
        </ul>
      </section>
    </div>
  </section>;
}

function App() {
  const [project, setProject] = useState(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.dataset.reveal = 'shown';
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });
    items.forEach((item) => {
      item.dataset.reveal = 'pending';
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="header" id="top">
      <nav className="shell nav" aria-label="Main navigation">
        <a href="#top" className="wordmark">mitansh<span>.</span>dev</a>
        <div className="nav-links">
          <a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </div>
        <Outbound href={github} className="nav-outbound">GitHub</Outbound>
      </nav>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
    <main id="main">
      <Hero />
      <Work onDetails={setProject} />
      <Experience />
    </main>
    <footer id="contact" className="contact-band">
      <div className="shell contact">
        <h2>Let’s <em>talk.</em></h2>
        <a href={`mailto:${email}`} className="email">{email} <span aria-hidden="true">↗</span></a>
        <div className="footer-links"><Outbound href={github}>GitHub</Outbound><Outbound href={linkedin}>LinkedIn</Outbound><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
        <p className="footer-name">Mitansh Dev · Chennai, India</p>
      </div>
    </footer>
    <ProjectDialog project={project} onClose={() => setProject(null)} />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
