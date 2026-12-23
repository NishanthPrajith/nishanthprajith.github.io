import { useEffect, useState } from 'react';
import ChapterPill from '../../chapters/chapter-pill';

// Floating section pill for a project sheet; sections are the headings of the case study.
export default function ProjectPill({ root }: { root: HTMLElement | null }) {
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!root) return;
    const found = Array.from(root.querySelectorAll<HTMLElement>('section.project-content[id]:not([id=""])'));
    setSections(found);
    const scroller = root.closest<HTMLElement>('.bottom-sheet-scroll');
    if (!scroller) return;
    const onScroll = () => {
      const line = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.35;
      let idx = 0;
      found.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) idx = i;
      });
      setCurrent(idx);
      const max = scroller.scrollHeight - scroller.clientHeight;
      setProgress(max > 0 ? Math.min(1, scroller.scrollTop / max) : 0);
    };
    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, [root]);

  if (sections.length < 2) return null;
  return (
    <ChapterPill
      chapters={sections.map((s) => s.querySelector('h2')?.textContent ?? s.id)}
      current={current}
      progress={progress}
      onJump={(i) => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        sections[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }}
    />
  );
}
