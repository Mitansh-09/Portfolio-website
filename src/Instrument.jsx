import { useState, useEffect, useRef } from 'react';
import * as motion from 'framer-motion/m';
import { useSpring, useReducedMotion } from 'framer-motion';

const spring = { stiffness: 300, damping: 30 };

// Magnetic button interaction inspired by BundUI on 21st.dev, with keyboard-safe anchor semantics.
export function Magnet({ children, ...props }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const reduced = useReducedMotion();
  function pull(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * .16);
    y.set((event.clientY - rect.top - rect.height / 2) * .22);
  }
  return <motion.a {...props} style={{ x, y }} onPointerMove={pull}
    onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.a>;
}

export function Reveal({ children }) {
  const reduced = useReducedMotion();
  if (reduced) return <span className="mask"><span>{children}</span></span>;
  return <span className="mask"><motion.span initial={{ y: '105%' }} whileInView={{ y: 0 }}
    viewport={{ once: true }} transition={{ duration: .82, ease: [.16, 1, .3, 1] }}>{children}</motion.span></span>;
}

import { projects } from './projects';
import { Expand } from './Gallery';
import { useDesktopMotion } from './motionMode';

const featured = projects.slice(0, 3);


export default function Instrument() {
  const [index, select] = useState(0);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef(null);
  const scene = useRef(null);
  const current = featured[index];
  const desktop = useDesktopMotion();
  const screenshot = project => import.meta.env.BASE_URL + (desktop && !reduced
    ? 'project-previews/' + project.id + '.jpg'
    : 'previews/' + project.id + '.webp');

  useEffect(() => {
    if (reduced || !desktop) return;
    let cancelled = false;
    const images = Array.from(root.current.querySelectorAll('.deck-picker img'));
    Promise.all([import('./deck'), ...images.map(image => image.decode())]).then(([{ mount }]) => {
      if (cancelled) return;
      scene.current = mount(root.current, images, () => setReady(false));
      setReady(true);
    }).catch(() => setReady(false));
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    };
  }, [reduced, desktop]);
  useEffect(() => { scene.current?.select(index); }, [index, ready]);

  return <div className="instrument" ref={root} role="group" aria-label="Featured case studies">
    <div className="deck-label label"><span>Case studies · Expand ⤢</span><span>0{index + 1} / 03</span></div>
    <Expand id={current.id} className="stage">
      <img hidden={ready} src={screenshot(current)} alt={current.name + ' interface'} />
      <canvas hidden={!ready} aria-hidden="true" />
    </Expand>
    <div className="deck-picker" role="group" aria-label="Choose a project preview">
      {featured.map((project, i) => <button type="button" key={project.id}
        aria-label={'Preview ' + project.name} aria-pressed={index === i} onClick={() => select(i)}>
        <img src={screenshot(project)} alt="" width="1280" height="720" />
      </button>)}
    </div>
    <div className="deck-bar">
      <a aria-live="polite" href={import.meta.env.BASE_URL + 'projects/' + current.slug + '/'}>{current.name} ↗</a>
      {[-1, 1].map(step => <motion.button key={step} aria-label={step < 0 ? 'Previous project' : 'Next project'}
        whileTap={{scale:.92}} onClick={() => select((index + step + 3) % 3)}>{step < 0 ? '←' : '→'}</motion.button>)}
    </div>
    <i className="guide gx" /><i className="guide gy" />
  </div>;
}
