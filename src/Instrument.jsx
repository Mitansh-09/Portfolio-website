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

export default function Instrument() {
  const [index, select] = useState(0);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef(null);
  const scene = useRef(null);
  const current = projects[index];

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    import('./deck').then(({ mount }) => {
      if (cancelled) return;
      scene.current = mount(root.current, projects.slice(0, 3), () => setReady(false));
      setReady(true);
    }).catch(() => setReady(false));
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    };
  }, [reduced]);
  useEffect(() => { scene.current?.select(index); }, [index, ready]);

  return <div className="instrument" ref={root} role="group" aria-label="Featured case studies">
    <div className="deck-label label"><span>Case studies</span><span>0{index + 1} / 03</span></div>
    <a className="stage" href={import.meta.env.BASE_URL + 'projects/' + current.slug + '/'}
       aria-label={'Read the ' + current.name + ' case study'}>
      <img hidden={ready} src={import.meta.env.BASE_URL + 'project-previews/' + current.id + '.jpg'} alt="" />
      <canvas hidden={!ready} aria-hidden="true" />
    </a>
    <div className="deck-bar">
      <a aria-live="polite" href={import.meta.env.BASE_URL + 'projects/' + current.slug + '/'}>{current.name} ↗</a>
      {[-1, 1].map(step => <motion.button key={step} aria-label={step < 0 ? 'Previous project' : 'Next project'}
        whileTap={{scale:.92}} onClick={() => select((index + step + 3) % 3)}>{step < 0 ? '←' : '→'}</motion.button>)}
    </div>
    <i className="guide gx" /><i className="guide gy" />
  </div>;
}
