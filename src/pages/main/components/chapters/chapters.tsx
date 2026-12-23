import './chapters.scss';
import { useSmoothScroll } from '../../../../lib/smooth-scroll';

import { useRef } from 'react';
import Reveal from '../../../../components/reveal/reveal';
import FooterLogo from '../footer-logo/footer-logo';
import Projects from '../projects/projects';
import Gallery from '../gallery/gallery';
import CareAbout from './care-about';
import Stickers from './stickers';
import { COPY } from '../../../../data/copy';
import { useClocks } from './use-clocks';
import { useReadingLine } from './use-reading-line';

const { chapters: CHAPTERS, headline: HEADLINE, stops: STOPS } = COPY;

export default function Chapters() {
  useSmoothScroll();
  const root = useRef<HTMLDivElement>(null);
  const { chapter } = useReadingLine(root);
  const { greeting, clocks } = useClocks();

  return (
    <div ref={root} className="chapters">
      <span
        className="reading-dot"
        aria-hidden="true"
        style={{ opacity: chapter === 0 ? 0 : 1 }}
      />

      <header className="hero" data-chapter={CHAPTERS[0]}>
        <h1 aria-label={HEADLINE}>
          {HEADLINE.split(' ').map((w, i) => (
            <span
              key={w}
              className="hero-word"
              aria-hidden="true"
              style={{ animationDelay: `${0.25 + i * 0.22}s` }}
            >
              {w}
            </span>
          ))}
        </h1>
        <p className="hero-role">{COPY.role}</p>
        <Stickers />
      </header>

      <section className="chapter column" data-chapter={CHAPTERS[1]}>
        <div className="meta">
          <span>{greeting}</span>
          <span className="clocks">
            {clocks.map(([name, time]) => (
              <span key={name}>{`${name} ${time}`}</span>
            ))}
          </span>
        </div>
        <div className="prose">
          {COPY.now.map((t) => (
            <p key={t} data-read>
              {t}
            </p>
          ))}
        </div>
      </section>

      <section className="chapter" data-chapter={CHAPTERS[2]}>
        <h2 className="label column">{CHAPTERS[2]}</h2>
        <Projects />
      </section>

      <section className="chapter column" data-chapter={CHAPTERS[3]}>
        <h2 className="label">{CHAPTERS[3]}</h2>
        <div className="prose">
          {COPY.gotHere.map((t) => (
            <p key={t} data-read>
              {t}
            </p>
          ))}
        </div>
        <ol className="stops">
          {STOPS.map(([place, label, rows], i) => (
            <Reveal as="li" key={place} index={i} className="stop">
              <div data-read>
                <b>{place}</b>
                <span className="stop-label">{label}</span>
                {rows.map(([detail, when]) => (
                  <span key={detail} className="stop-row">
                    <span>{detail}</span>
                    <span>{when}</span>
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="chapter column" data-chapter={CHAPTERS[4]}>
        <h2 className="label">{CHAPTERS[4]}</h2>
        <div className="prose">
          <CareAbout />
        </div>
      </section>

      <section className="chapter" data-chapter={CHAPTERS[5]}>
        <div className="column">
          <h2 className="label">{CHAPTERS[5]}</h2>
          <div className="prose">
            <p data-read>{COPY.camera}</p>
          </div>
        </div>
        <Gallery />
      </section>

      <section className="chapter column ending" data-chapter={CHAPTERS[6]}>
        <h2 className="label">{CHAPTERS[6]}</h2>
        <div className="prose">
          {COPY.closing.map((t) => (
            <p key={t} data-read>
              {t.includes(COPY.email) ? (
                <>
                  {t.split(COPY.email)[0]}
                  <a className="mail" href={`mailto:${COPY.email}`}>
                    {COPY.email}
                  </a>
                  {t.split(COPY.email)[1]}
                </>
              ) : (
                t
              )}
            </p>
          ))}
        </div>
        <Reveal className="logo">
          <FooterLogo color="var(--ink)" />
        </Reveal>
      </section>

      <div className="edge-fade" aria-hidden="true" />
    </div>
  );
}
