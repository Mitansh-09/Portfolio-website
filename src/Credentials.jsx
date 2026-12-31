import { useState } from 'react';
import * as motion from 'framer-motion/m';
import { useReducedMotion } from 'framer-motion';
import { Reveal } from './Instrument';
import './credentials.css';

const credentials = [
  {
    id: 'openenv', title: 'Meta PyTorch OpenEnv Hackathon',
    issuer: 'Scaler School of Technology', date: 'Apr 2026',
    type: 'Round 1 qualification',
    detail: 'Our team reached the finals with SanskritEnv. I wrote the scoring rules for six Sanskrit manuscript tasks across 900 hand-annotated episodes.',
    project: 'https://github.com/Mitansh-09/Sanskrit-Env',
  },
  {
    id: 'bharat', title: 'AI for Bharat Hackathon',
    issuer: 'AWS × Hack2skill', date: 'Jun 2026',
    type: 'Qualified prototype',
    detail: 'I built and submitted a prototype using generative AI on AWS. It met the hackathon’s qualification criteria.',
  },
  {
    id: 'claude', title: 'Claude Code in Action',
    issuer: 'Anthropic', type: 'Course completion',
    detail: 'I completed Anthropic’s course on using Claude Code in software development.',
  },
  {
    id: 'engineering', title: 'Software Engineering',
    issuer: 'JPMorgan Chase & Co. · Forage', date: 'Oct 2025',
    type: 'Job simulation',
    detail: 'I integrated Kafka, an H2 database and a REST API, then implemented a REST controller.',
  },
  {
    id: 'genai', title: 'Mastering Generative AI',
    issuer: 'Techobytes · IISc Bengaluru', date: 'Sep 2025',
    type: 'Workshop participation',
    detail: 'I attended a two-day workshop at IISc Bengaluru, organised by Techobytes with Rhapsody 4.0 and the IISc Student Council.',
  },
  {
    id: 'operations', title: 'Operations',
    issuer: 'Goldman Sachs · Forage', date: 'Oct 2025',
    type: 'Job simulation',
    detail: 'I practised the steps involved in processing transactions for ultra-high-net-worth clients.',
  },
];

export default function Credentials() {
  const [selected, select] = useState(credentials[0]);
  const reduced = useReducedMotion();
  const source = import.meta.env.BASE_URL + 'credentials/' + selected.id + '.jpg';

  const preview = selected.id === 'openenv' ? import.meta.env.BASE_URL + 'previews/openenv.webp' : source;
  return <section className="shell certificates-page" aria-labelledby="credentials-title">
    <a className="kicker" href={import.meta.env.BASE_URL}>← Portfolio</a>
    <h1 id="credentials-title"><Reveal>Certifications<span className="accent">.</span></Reveal></h1>
    <div className="credential-grid" style={{ gridTemplateRows: "repeat(" + credentials.length + ", auto)" }}>
      {credentials.map((item, index) => {
        const active = item.id === selected.id;
        return <button key={item.id} className="credential-choice" type="button"
          style={{ '--position': index + 1 }} aria-pressed={active}
          aria-controls="credential-preview" onClick={() => select(item)}>
          <span>
            <strong>{item.title}</strong>
            <small>{item.issuer}{item.date && ' · ' + item.date}</small>
          </span>
          <motion.span aria-hidden="true" animate={{ rotate: active ? 45 : 0 }}>↗</motion.span>
        </button>;
      })}
      <div id="credential-preview" style={{ order: credentials.indexOf(selected) + 1 }} aria-live="polite" aria-atomic="true">
        <motion.figure key={selected.id}
          initial={reduced ? false : { opacity: 0, y: 10, rotate: -0.7 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}>
          <a className="credential-image" href={source} target="_blank" rel="noopener noreferrer">
            <img src={preview} fetchPriority="high" decoding="async"
              alt={selected.title + ' certificate for Mitansh Dev'} />
            <span>View full size ↗</span>
          </a>
          <figcaption>{selected.type}</figcaption>
          <p>{selected.detail}</p>
          {selected.project && <a href={selected.project}>Explore SanskritEnv ↗</a>}
        </motion.figure>
      </div>
    </div>
  </section>;
}
