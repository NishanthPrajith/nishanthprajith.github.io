import './chapter-pill.scss';
import { useEffect, useRef, useState } from 'react';

type Props = {
  chapters: string[];
  current: number;
  progress: number;
  onJump: (index: number) => void;
};

// Current chapter, a progress ring, and a list of every chapter that jumps to it.
export default function ChapterPill({
  chapters,
  current,
  progress,
  onJump,
}: Props) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  // The list unmounts on close, so hand focus to the toggle instead of losing it.
  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  // Esc only means something while the list is open; otherwise it must not steal focus (sheets use Esc too).
  const isOpen = useRef(open);
  isOpen.current = open;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !isOpen.current) return;
      e.stopPropagation(); // capture phase: the first Esc only closes the list, not the sheet behind it
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  return (
    <>
    <nav className={`chapter-pill${open ? ' is-open' : ''}`} aria-label="Chapters">
      {/* Always mounted so it can animate; hidden from assistive tech and the tab order while closed. */}
      <div className="chapter-pill-panel" aria-hidden={!open}>
        <ul aria-label="Chapters">
          {chapters.map((c, i) => (
            <li key={c} style={{ ['--i' as string]: i }}>
              <button
                type="button"
                aria-current={i === current ? 'true' : undefined}
                onClick={() => {
                  close();
                  onJump(i);
                }}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        ref={toggle}
        className="chapter-pill-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <i
          className="chapter-pill-ring"
          aria-hidden="true"
          style={{ ['--p' as string]: `${progress * 360}deg` }}
        />
        {chapters[current]}
      </button>
    </nav>
    </>
  );
}
