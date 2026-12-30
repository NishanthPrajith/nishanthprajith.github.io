// The full photo collection: a filterable feed or grid of large photos, after fyi.photos.
import '../main/main.scss';
import '../main/components/gallery/gallery.scss';
import './photos.scss';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useDropParams, useOpenSheet } from '../../components/sheet/sheet';
import { Album, ALBUMS } from '../../data/albums';
import { CarouselCardItem } from '../../data/types';
import FooterLogo from '../main/components/footer-logo/footer-logo';
import { Masonry, ratio, thumb, useNarrow, Viewer } from '../main/components/gallery/gallery';

const PLACES: Record<string, [string, string[]]> = {
  france: ['France', ['paris', 'versailles']],
  italy: ['Italy', ['duomo-di-milano', 'milan', 'sforzesco-castle']],
  uk: ['UK', ['london', 'windsor-castle', 'st-pauls-cathedral', 'seven-sisters', 'scotland', 'silverstone', 'london-christmas']],
  portugal: ['Portugal', ['portugal']],
};

const newestFirst = [...ALBUMS].sort((a, b) => Date.parse(`1 ${b.when}`) - Date.parse(`1 ${a.when}`));
// The order "All" runs in; any album not listed goes last, newest first.
const ALL_ORDER = [
  'duomo-di-milano',
  'sforzesco-castle',
  'versailles',
  'london-christmas',
  'silverstone',
  'scotland',
  'seven-sisters',
  'windsor-castle',
  'st-pauls-cathedral',
  'paris',
  'portugal',
  'milan',
  'london',
];
const rank = (a: Album) => (ALL_ORDER.includes(a.key) ? ALL_ORDER.indexOf(a.key) : ALL_ORDER.length);
const allOrder = [...newestFirst].sort((a, b) => rank(a) - rank(b));
// Each photo carries its own place and month, so one viewer can run across albums.
const photosOf = (albums: Album[]): CarouselCardItem[] =>
  albums.flatMap((a) =>
    a.items.map((p) => ({ ...p, id: `${a.key}/${p.id}`, group: `${p.group ?? a.name}, ${a.when}` }))
  );

const TICKS = 7;

// Seven dashes down the right edge: the one nearest the scroll position is longest and the wave fades out from it.
function ScrollTicks() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let shown = 0; // the eased position the dashes draw, chasing the real scroll position
    let raf = 0;
    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) * (TICKS - 1);
    };
    const draw = () => {
      shown += (target() - shown) * 0.14;
      ref.current?.childNodes.forEach((t, i) => {
        const w = Math.max(0, 1 - Math.abs(i - shown) / 2.5);
        (t as HTMLElement).style.setProperty('--w', w.toFixed(3));
      });
      raf = Math.abs(target() - shown) > 0.002 ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    shown = target();
    draw();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
    };
  }, []);
  return (
    <div className="scroll-ticks" ref={ref} aria-hidden="true">
      {Array.from({ length: TICKS }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

export default function PhotosPage() {
  const history = useHistory();
  const location = useLocation();
  const open = useOpenSheet();
  const narrow = useNarrow();
  const [info, setInfo] = useState<string | null>(null);
  const [menu, setMenu] = useState(false); // the phone's filter menu
  const q = new URLSearchParams(location.search);
  const album = ALBUMS.find((a) => a.key === q.get('a'));
  const f = album ? 'albums' : q.get('f') ?? 'all';
  const grid = q.get('view') === 'grid';
  const title = album?.name ?? PLACES[f]?.[0] ?? 'All';

  const items = useMemo(() => {
    if (album) return photosOf([album]);
    const keys = PLACES[f]?.[1];
    return photosOf(keys ? newestFirst.filter((a) => keys.includes(a.key)) : allOrder);
  }, [album, f]);
  // The viewer treats whatever is on screen as one album.
  const shown: Album = { key: 'photos', name: title, when: '', cover: 1, items };

  const n = Number(q.get('photo'));
  const lastN = useRef(0);
  if (n > 0) lastN.current = n;
  const badPhoto = q.has('photo') && !(Number.isInteger(n) && n >= 1 && n <= items.length);
  useDropParams(badPhoto, 'photo');

  // A new filter starts from the top; opening a photo does not move the page.
  useEffect(() => {
    lastN.current = 0;
    window.scrollTo(0, 0);
  }, [f, album, grid]);
  // The phone menu closes on a tap anywhere outside it.
  useEffect(() => {
    if (!menu) return;
    const off = (e: PointerEvent) => !(e.target as Element).closest('.photos-menu-wrap') && setMenu(false);
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  }, [menu]);
  // The viewer is portalled to <body>: this class turns it white here.
  useEffect(() => {
    document.body.classList.add('photos-open');
    return () => document.body.classList.remove('photos-open');
  }, []);

  const to = (params: Record<string, string>) => {
    const next = new URLSearchParams(params);
    if (grid) next.set('view', 'grid');
    return { pathname: '/photos', search: next.toString() ? `?${next}` : '' };
  };
  const setView = (view: 'feed' | 'grid') => {
    const next = new URLSearchParams(location.search);
    next.delete('photo');
    if (view === 'grid') next.set('view', 'grid');
    else next.delete('view');
    history.replace({ pathname: '/photos', search: next.toString() ? `?${next}` : '' });
  };

  const tile = (p: CarouselCardItem, i: number) => (
    <div key={p.id} className="photo-wrap" style={{ ['--ar' as string]: ratio(p) }}>
      <button
        type="button"
        className="album-tile"
        aria-label={`Open ${title} photo ${i + 1}`}
        // Local only: numbers for naming photos to drop or use as covers.
        data-n={album && window.location.hostname === 'localhost' ? i + 1 : undefined}
        style={{ ['--ar' as string]: ratio(p), aspectRatio: String(ratio(p)) }}
        // On a phone the photos stay in place: no expanded viewer.
        onClick={narrow ? undefined : () => open('photo', String(i + 1))}
      >
        <img loading="lazy" src={thumb(p)} alt={p.alt ?? p.group ?? title} />
        {/* The feed is near full width: the full-size file fades in over the thumbnail once it has loaded. */}
        {!grid && (
          <img
            className="tile-full"
            loading="lazy"
            src={p.image}
            alt=""
            aria-hidden="true"
            onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
            onError={(e) => e.currentTarget.remove()}
          />
        )}
      </button>
      {/* Some photos only carry a place name as their title: nothing to show for those. */}
      {p.title.includes('Focal Length') && (
        <>
          {info === p.id && <p className="viewer-details tile-details">{p.title.replace(/, /g, '\n')}</p>}
          <button
            type="button"
            className="tile-info"
            aria-label="Photo info"
            aria-expanded={info === p.id}
            onClick={() => setInfo(info === p.id ? null : p.id)}
          >
            <span className="viewer-glass" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 22 22">
                <path d="M11 10v7M11 5.5v.01" fill="none" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );

  const link = (label: string, params: Record<string, string>, on: boolean) => (
    <Link key={label} to={to(params)} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>
      {label}
    </Link>
  );

  return (
    <div className="page photos-page">
      <Helmet>
        <title>{`${title}, Photos, Nishanth Prajith`}</title>
      </Helmet>
      <Link to="/" className="photos-logo" aria-label="Nishanth Prajith, home">
        <FooterLogo color="var(--ink)" />
      </Link>
      <ScrollTicks />
      <aside>
        {/* On a phone this is one pill: the list grows up out of the button, as on the project pages. */}
        <div className={`photos-menu-wrap${menu ? ' is-open' : ''}`}>
        <div className="photos-nav-panel" aria-hidden={narrow && !menu}>
        <nav className="photos-nav" aria-label="Photo filters" onClick={() => setMenu(false)}>
          <div style={{ ['--i' as string]: 0 }}>{link('All', {}, f === 'all')}</div>
          {Object.entries(PLACES).map(([key, [label, keys]], i) => (
            <div key={key} style={{ ['--i' as string]: i + 1 }}>
              {link(label, { f: key }, f === key)}
              {/* A country with a single album of the same name needs no sub-list. */}
              {keys.length > 1 && (
                <ul>
                  {ALBUMS.filter((a) => keys.includes(a.key)).map((a) => (
                    <li key={a.key}>{link(a.name, { a: a.key }, album === a)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
        </div>
        <button type="button" className="photos-menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {title}
          <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
            <path d="M1 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        </div>
      </aside>

      <main>
        {grid ? (
          <Masonry ratios={items.map(ratio)} columns={narrow ? 2 : 4}>
            {items.map(tile)}
          </Masonry>
        ) : (
          <div className="photos-feed">{items.map(tile)}</div>
        )}
      </main>

      <div className="photos-view" role="group" aria-label="Layout" data-view={grid ? 'grid' : 'feed'}>
        {(['feed', 'grid'] as const).map((v) => {
          const label = v === 'feed' ? 'Full' : 'Preview';
          return (
            <button key={v} type="button" title={label} aria-label={`${label} view`} aria-pressed={(v === 'grid') === grid} onClick={() => setView(v)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                {v === 'feed' ? (
                  <>
                    <rect y="1" width="14" height="9" rx="1" />
                    <rect x="3" y="12" width="8" height="1.5" rx="0.75" />
                  </>
                ) : (
                  <path d="M0 0h5.5v5.5H0zM8.5 0H14v5.5H8.5zM0 8.5h5.5V14H0zM8.5 8.5H14V14H8.5z" />
                )}
              </svg>
            </button>
          );
        })}
      </div>

      {!badPhoto && lastN.current > 0 && lastN.current <= items.length && (
        <Viewer album={shown} n={n || lastN.current} closing={n === 0} strip />
      )}
    </div>
  );
}
