import { useState, useEffect, useMemo } from 'react';
import * as motion from 'framer-motion/m';
import { useSpring, useReducedMotion } from 'framer-motion';

const spring = { stiffness: 300, damping: 30 };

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
  if (reduced) return <span className="mask">{children}</span>;
  return <span className="mask"><motion.span initial={{ y: '105%' }} whileInView={{ y: 0 }}
    viewport={{ once: true }} transition={{ duration: .82, ease: [.16, 1, .3, 1] }}>{children}</motion.span></span>;
}

// Project a closed tube as cross sections perpendicular to its centreline.
function coil(mode) {
  function point(t) {
    const radius = 130 + 41 * Math.cos((mode + 2) * t);
    return [radius * Math.cos(t), radius * Math.sin(t) * .71 + 67 * Math.sin((mode + 2) * t), 80 * Math.cos(t + .7)];
  }
  return Array.from({ length: 126 }, (_, index) => {
    const t = index * Math.PI / 63;
    const [x, y, z] = point(t);
    const [nextX, nextY, nextZ] = point(t + .01);
    const angle = Math.atan2(nextY - y, nextX - x) * 180 / Math.PI;
    const depth = Math.abs(nextZ - z) / Math.hypot(nextX - x, nextY - y, nextZ - z);
    return <ellipse key={index} transform={`translate(${x} ${y}) rotate(${angle})`}
      rx={Math.max(1, 69 * depth)} ry="69" opacity={.68 + z / 260} />;
  });
}

const forms = ['Orbit', 'Fold', 'Wave'];

export default function Instrument() {
  const [mode, setMode] = useState(1);
  const rings = useMemo(() => coil(mode), [mode]);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  useEffect(() => {
    if (reduced || paused) {
      rotateX.jump(0);
      rotateY.jump(0);
    }
  }, [reduced, paused, rotateX, rotateY]);
  function tilt(event) {
    if (reduced || paused || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 54);
    rotateX.set((.5 - (event.clientY - rect.top) / rect.height) * 50);
  }
  return <div className="instrument" data-paused={paused} onPointerMove={tilt} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
    <motion.div className="model" style={{ rotateX, rotateY }}>
      <motion.svg viewBox="-260 -260 520 520" fill="none" stroke="currentColor" strokeWidth="1.25"
        aria-hidden="true" initial={false} animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 105, damping: 18 }}>
        <g><motion.g key={mode} initial={{ opacity: .5 }} animate={{ opacity: 1 }}>{rings}</motion.g></g>
      </motion.svg>
    </motion.div>
    <div className="controls flex items-center justify-between">
      <button onClick={() => setMode((mode + 1) % forms.length)}>
        <span aria-live="polite">{forms[mode]}</span> <span aria-hidden="true">↻</span>
        <span className="sr-only"> — Switch wireframe shape</span>
      </button>
      {!reduced && <button onClick={() => setPaused(!paused)}>{paused ? 'Play ▷' : 'Pause Ⅱ'}</button>}
    </div>
  </div>;
}
