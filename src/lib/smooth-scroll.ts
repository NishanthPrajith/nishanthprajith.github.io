import 'lenis/dist/lenis.css';
import Lenis from 'lenis';
import { useEffect } from 'react';

let lenis: Lenis | null = null;

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth page scrolling (Lenis) for the main page. Off for reduced motion and in jsdom,
// where there is no real scrolling to smooth.
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion() || navigator.userAgent.includes('jsdom')) return;
    const instance = new Lenis({ duration: 1.15 });
    lenis = instance;
    let frame = requestAnimationFrame(function raf(time) {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis = null;
    };
  }, []);
}

// Scroll to an element, through Lenis when it is running so the two do not fight.
export function scrollToElement(el: Element) {
  if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.4 });
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}
