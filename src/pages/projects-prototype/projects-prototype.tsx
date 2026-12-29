// PROTOTYPE (throwaway): the projects as type-specimen slides, after /ref-img.png. Route: /#/projects-prototype. Delete after review.
import './projects-prototype.scss';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { PROJECT_CARDS } from '../../data/project-data';
import Icon from './icons';

const pad = (n: number) => String(n).padStart(2, '0');

export default function ProjectsPrototype() {
  const [i, setI] = useState(0);
  const total = PROJECT_CARDS.length;
  const go = (d: number) => setI((v) => (v + d + total) % total);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  const p = PROJECT_CARDS[i];
  // The real title, set as large as fits: 1 to 3 lines depending on length.
  const len = p.title.length;
  const lines = len <= 12 ? 1 : len <= 26 ? 2 : 3;
  const fs = Math.min(13, 66 / (0.72 * (Math.ceil(len / lines) + 1)));
  const links = [...(p.href ? [{ text: 'Repository', link: p.href }] : []), ...(p.additionalLinks ?? [])];

  return (
    <main className="pp">
      <Helmet>
        <title>Projects, Nishanth Prajith</title>
        <meta name="theme-color" content="#ffffff" />
      </Helmet>

      <div className="pp-slide" key={p.id}>
        <header className="pp-mono pp-row">
          <Link to="/">NISHANTH PRAJITH®</Link>
          <span>MMX XVI</span>
        </header>

        <div className="pp-hero">
          <h1 className="pp-word" style={{ ['--fs' as string]: `${fs}vw` }}>{p.title.replace(/-/g, '\u2011')}</h1>
          <Icon id={p.id} />
        </div>
        
        <div className="pp-mono pp-row pp-meta">
          <span>NISHANTH PRAJITH®</span>
          <span>{`PROJECT ${pad(i + 1)} / ${pad(total)}`}</span>
          <span>MMX XVI</span>
        </div>
        <hr />

        <p className="pp-statement">{p.description}</p>

        <hr />
        <div className="pp-cols">
          <p>{p.title}</p>
          <p>
            {links.map((l) => (
              <a key={l.link} href={l.link} target="_blank" rel="noreferrer">{l.text}</a>
            ))}
          </p>
        </div>
      </div>

      <button type="button" className="pp-arrow pp-prev" aria-label="Previous project" onClick={() => go(-1)}>‹</button>
      <button type="button" className="pp-arrow pp-next" aria-label="Next project" onClick={() => go(1)}>›</button>
      <div className="pp-dots" role="tablist" aria-label="Projects">
        {PROJECT_CARDS.map((c, n) => (
          <button key={c.id} type="button" role="tab" aria-selected={n === i} aria-label={c.title} className={n === i ? 'is-on' : ''} onClick={() => setI(n)} />
        ))}
      </div>
    </main>
  );
}
