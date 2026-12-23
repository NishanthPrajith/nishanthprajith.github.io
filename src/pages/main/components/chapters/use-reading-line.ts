import { RefObject, useEffect, useState } from 'react';

const READING_LINE = 0.4; // viewport fraction of the reading line
const READ_RANGE = 0.35; // a block reads as ink within this fraction of it
const CHAPTER_LINE = 0.5; // a chapter is current once its top passes this

// The reading line sits at 40vh: the nearest [data-read] block turns to ink,
// the rest stay grey. Also reports the current chapter and scroll progress.
export function useReadingLine(root: RefObject<HTMLElement | null>) {
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const blocks = Array.from(el.querySelectorAll<HTMLElement>('[data-read]'));
    const sections = Array.from(el.querySelectorAll<HTMLElement>('[data-chapter]'));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let best: HTMLElement | null = null;
      let bestD = Infinity;
      blocks.forEach((b) => {
        const r = b.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh * READING_LINE);
        if (d < bestD) {
          bestD = d;
          best = b;
        }
      });
      blocks.forEach((b) =>
        b.classList.toggle('is-read', b === best && bestD < vh * READ_RANGE)
      );
      // Hide the dot while the photo albums sit under it.
      const g = el.querySelector('.gallery')?.getBoundingClientRect();
      el.querySelector('.reading-dot')?.classList.toggle(
        'is-hidden',
        !!g && g.top <= vh * READING_LINE + 8 && g.bottom >= vh * READING_LINE - 8
      );
      let c = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= vh * CHAPTER_LINE) c = i;
      });
      setChapter(c);
      setProgress(
        Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - vh))
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [root]);

  // Raindrop: scroll speed stretches the dot along the scroll, then it settles back.
  useEffect(() => {
    const dot = root.current?.querySelector<HTMLElement>('.reading-dot');
    if (!dot || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = window.scrollY;
    let drop = 0;
    let dir = 1;
    let raf = requestAnimationFrame(function tick() {
      const y = window.scrollY;
      const v = y - last; // px per frame
      last = y;
      if (v) dir = Math.sign(v);
      const target = Math.min(1, Math.abs(v) / 60);
      drop += (target - drop) * (target > drop ? 0.35 : 0.12); // snap out, ease back
      dot.style.setProperty('--drop', drop < 0.005 ? '0' : drop.toFixed(3));
      dot.style.setProperty('--dir', String(dir));
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [root]);

  return { chapter, progress };
}
