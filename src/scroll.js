import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setupScroll() {
  const lenis = new Lenis({
    autoRaf: true,
    anchors: true,
    lerp: .14,
    prevent: node => node.closest?.('dialog') || document.body.classList.contains('dialog-open'),
  });
  lenis.on('scroll', ScrollTrigger.update);
  const context = gsap.context(() => {
    const hero = gsap.to('.model svg > g', {
      rotation: 58, transformOrigin: '50% 50%', ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    const instrument = document.querySelector('.instrument');
    const pause = new MutationObserver(() => {
      if (instrument.dataset.paused === 'true') hero.scrollTrigger.disable(false);
      else hero.scrollTrigger.enable();
    });
    pause.observe(instrument, { attributes: true, attributeFilter: ['data-paused'] });
    if (instrument.dataset.paused === 'true') hero.scrollTrigger.disable(false);
    gsap.from('.index', {
      y: 28, rotation: -.65, transformOrigin: 'left top', ease: 'none',
      scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top 45%', scrub: true },
    });
    return () => pause.disconnect();
  });
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  observer.observe(document.querySelector('main'));
  const lock = new MutationObserver(() => {
    if (document.body.classList.contains('dialog-open')) lenis.stop();
    else lenis.start();
  });
  lock.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  return () => {
    lock.disconnect();
    observer.disconnect();
    context.revert();
    lenis.destroy();
  };
}
