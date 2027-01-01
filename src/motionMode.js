import { useSyncExternalStore } from 'react';

const desktop = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
function subscribe(notify) {
  desktop.addEventListener('change', notify);
  return () => desktop.removeEventListener('change', notify);
}
export function useDesktopMotion() {
  return useSyncExternalStore(subscribe, () => desktop.matches);
}

// The same transition threshold is used by native scrolling and ScrollTrigger.
export function paletteTransition() {
  const root = document.documentElement;
  let automatic = true;
  try { automatic = !localStorage.getItem('portfolio-theme'); } catch {}
  let requested = root.dataset.palette === 'light';
  return light => {
    if (!automatic || root.dataset.manual || requested === light) return;
    requested = light;
    const apply = () => {
      if (root.dataset.manual) return;
      root.dataset.palette = light ? 'light' : 'dark';
      document.querySelector('meta[name="theme-color"]').content = light ? '#f7f5ef' : '#0a0a0a';
    };
    if (document.startViewTransition) document.startViewTransition(apply).ready.catch(() => {});
    else apply();
  };
}
