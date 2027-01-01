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
    const root = document.documentElement;
    let automatic = true;
    try { automatic = !localStorage.getItem('portfolio-theme'); } catch {}
    let requested = root.dataset.palette === "light";
    function dawn(light) {
      if (!automatic || root.dataset.manual) return;
      const apply = () => {
        if(root.dataset.manual) return;
        root.dataset.palette = light ? 'light' : 'dark';
        document.querySelector('meta[name="theme-color"]').content = light ? '#f7f5ef' : '#0a0a0a';
      };
      if (requested === light) return;
      requested = light;
      if (document.startViewTransition) document.startViewTransition(apply).ready.catch(() => {});
      else apply();
    }
    ScrollTrigger.create({
      trigger:'#services', start:'top 64%',
      onEnter:()=>dawn(true), onLeaveBack:()=>dawn(false),
      onRefresh:self=>dawn(self.progress > 0)
    });
    gsap.to('.stage canvas', { yPercent:6, ease:'none',
      scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}
    });
    gsap.from('.index', {
      y: 28, rotation: -.65, transformOrigin: 'left top', ease: 'none',
      scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top 45%', scrub: true },
    });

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
