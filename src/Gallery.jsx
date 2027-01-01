import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { projects, archive } from './projects';
import './gallery.css';

const Gallery = createContext(null);
const extra = {
  undo: ['Check the timed-out booking', 'Review the recovered shuttle booking', 'Check the simulated refund', 'Read the trip receipt']
    .map((caption, i) => ['project-previews/undo-0' + (i + 1) + '.jpg', caption]),
  queue: [
    ['queuewise-customer.webp', 'Customer view · token 1 waiting'],
    ['queuewise-staff.webp', 'Staff view · token 1 checked in'],
  ],
  sanskrit: [['credentials/openenv.jpg', 'Meta PyTorch OpenEnv Hackathon · Round 1 qualification']],
};

const frames = [...projects, ...archive.map(([name, live]) => ({
  name, live, id: name.toLowerCase().replaceAll(' ', '-')
}))].flatMap(project => {
  const cover = project.id === 'drive' ? 'drivelegal-preview.jpg' : 'project-previews/' + project.id + '.jpg';
  return [[cover, 'Overview'], ...(extra[project.id] || [])].map(([file, caption], slide) => ({
    project, slide, caption, src: import.meta.env.BASE_URL + file,
  }));
});

export function Expand({ id, slide = 0, children, className = '', ...props }) {
  const open = useContext(Gallery);
  const index = frames.findIndex(f => f.project.id === id && f.slide === slide);
  return <button type="button" className={'expand ' + className} onClick={() => open(index)}
    aria-label={'Open full-screen gallery for ' + frames[index].project.name + ' · ' + frames[index].caption}
    aria-haspopup="dialog" {...props}>{children || 'View gallery ⤢'}</button>;
}

export function GalleryProvider({ children }) {
  const [index, select] = useState(null);
  return <Gallery.Provider value={select}>
    {children}
    {index !== null && <Viewer start={index} dismiss={() => select(null)} />}
  </Gallery.Provider>;
}

function Viewer({ start, dismiss }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const [index, set] = useState(start);
  const { project, caption, src } = frames[index];
  const move = step => set(i => (i + step + frames.length) % frames.length);
  useEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    document.body.classList.add('gallery-open');
    element.showModal();
    return () => {
      document.body.classList.remove('gallery-open');
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={dialog} className="gallery" aria-label="Project gallery" onClose={dismiss}
    onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 1 : -1);
      }
    }}>
    <div className="gallery-head">
      <strong>{project.name}</strong>
      <a href={src} target="_blank" rel="noopener noreferrer">Original ↗</a>
      <button type="button" aria-label="Close gallery" onClick={() => dialog.current.close()}>×</button>
    </div>
    <div className="gallery-screen"
      onTouchStart={e => {touch.current = e.touches.length === 1 ? e.touches[0] : null;}}
      onTouchCancel={() => {touch.current = null;}}
      onTouchEnd={e => {
        const origin = touch.current;
        touch.current = null;
        if (!origin || e.touches.length) return;
        const dx = e.changedTouches[0].clientX - origin.clientX;
        const dy = e.changedTouches[0].clientY - origin.clientY;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.5)) move(dx < 0 ? 1 : -1);
      }}>
      <img key={src} src={src} alt={project.name + ' · ' + caption} draggable="false" />
    </div>
    <div className="gallery-nav">
      <button aria-label="Previous image" onClick={() => move(-1)}>←</button>
      <div aria-live="polite" aria-atomic="true">
        <span className="label">{project.name} · {index+1} / {frames.length}</span>
        <div>{caption}</div>
      </div>
      <button aria-label="Next image" onClick={() => move(1)}>→</button>
    </div>
  </dialog>;
}
