import './gallery.scss';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { COPY } from '../../../../data/copy';
import Sheet, { useDropParams, useOpenSheet } from '../../../../components/sheet/sheet';
import { Album, ALBUMS } from '../../../../data/albums';
import { CarouselCardItem } from '../../../../data/types';

export const ratio = (p: CarouselCardItem) => p.photo?.aspectRatio || 1.5;
export const thumb = (p: CarouselCardItem) => p.photo?.thumbnail || p.image;
const alt = (p: CarouselCardItem, a: Album) => p.alt ?? a.name;
// Photo numbers on the tiles are a local aid for picking photos; they never show on the live site.
const IS_LOCAL = window.location.hostname === 'localhost';
const count = (a: Album) => `${a.when}, ${a.items.length} photos`;

// The tile a photo flies out of and back to: an album tile, or a card in the main page row.
const findTile = (album: Album, n: number) =>
  document.querySelector<HTMLElement>(
    `[data-tile="${album.name} ${n}"], .album-tile[aria-label="Open ${album.name} photo ${n}"]`
  );

export function Viewer({ album, n, closing, strip }: { album: Album; n: number; closing: boolean; strip?: boolean }) {
  const history = useHistory();
  const location = useLocation();
  const total = album.items.length;
  const p = album.items[n - 1];
  const [loaded, setLoaded] = useState<string | null>(null);
  // The photo whose camera details are showing: moving to another photo hides them.
  const [info, setInfo] = useState<string | null>(null);

  // Open from the clicked tile: the photo grows out of its thumbnail's position (FLIP). Only on the first open.
  const flipped = useRef(false);
  const stage = useCallback(
    (el: HTMLDivElement | null) => {
      // Not while closing: Sheet mounts its closing copy fresh, which must not replay the open.
      if (!el || flipped.current || closing) return;
      flipped.current = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !el.animate) return;
      const tile = findTile(album, n);
      const photo = el.querySelector<HTMLElement>('.viewer-photo');
      if (!tile || !photo) return;
      const a = tile.getBoundingClientRect();
      const b = photo.getBoundingClientRect();
      if (!b.width || !b.height) return;
      photo.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`,
          },
          { transformOrigin: 'top left', transform: 'none' },
        ],
        { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    },
    [album, n, closing]
  );

  // Close: the photo flies back onto its thumbnail while the backdrop fades (the reverse of the open).
  // Wait a frame: Sheet only renders its closing state after this effect has run.
  useEffect(() => {
    if (!closing) return;
    flipped.current = false; // the viewer stays mounted after closing: let the next open fly out of its tile again
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = requestAnimationFrame(() => {
      const tile = findTile(album, n);
      const photo = document.querySelector<HTMLElement>('.sheet .viewer-photo');
      if (!tile || !photo || !photo.animate) return;
      // After prev/next the row card may be off screen: bring it back before flying to it.
      if (tile.dataset.tile) tile.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const a = tile.getBoundingClientRect();
      const b = photo.getBoundingClientRect();
      if (!b.width || !b.height) return;
      photo.animate(
        [
          { transformOrigin: 'top left', transform: 'none' },
          {
            transformOrigin: 'top left',
            transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`,
          },
        ],
        { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
    });
    return () => cancelAnimationFrame(id);
  }, [closing, album, n]);

  const go = (to: number) => {
    const q = new URLSearchParams(location.search);
    q.set('photo', String(to));
    history.replace({ ...location, search: `?${q}` });
  };
  const step = (d: number) => go(((n - 1 + d + total) % total) + 1);

  // The strip of every photo: the current one sits in the middle. It can be scrolled to look ahead,
  // and drifts back to the current photo once left alone.
  const stripRef = useRef<HTMLDivElement>(null);
  const idle = useRef(0);
  const centre = useCallback(
    (behavior: ScrollBehavior) => {
      const row = stripRef.current;
      const cur = row?.querySelectorAll('button')[n - 1];
      if (!row || !cur) return;
      const left = cur.offsetLeft + cur.offsetWidth / 2 - row.clientWidth / 2;
      if (Math.abs(row.scrollLeft - left) > 2) row.scrollTo({ left, behavior });
    },
    [n]
  );
  useEffect(() => {
    const row = stripRef.current;
    centre(row?.dataset.ready ? 'smooth' : 'auto');
    if (row) row.dataset.ready = '1';
    return () => window.clearTimeout(idle.current);
  }, [centre, strip]);
  const driftBack = () => {
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => centre('smooth'), 1500);
  };

  // Preload only the neighbours.
  useEffect(() => {
    [n - 2 + total, n].forEach((i) => {
      new Image().src = album.items[i % total].image;
    });
  }, [album, n, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (closing) return; // the viewer stays mounted once closed: arrows must not reopen it
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <Sheet param="photo" variant="full" label={`${album.name} photo`}>
      {p && (
        <div className={`viewer${strip ? ' has-strip' : ''}`}>
          <div className="viewer-stage" ref={stage}>
            {/* The small thumbnail shows at once; the full-size file fades in over it when it has loaded. */}
            <div
              className="viewer-photo"
              key={p.id}
              style={{ ['--ar' as string]: ratio(p) }}
            >
              <img className="viewer-thumb" src={thumb(p)} alt="" aria-hidden="true" />
              <img
                className={`viewer-full${loaded === p.id ? ' is-loaded' : ''}`}
                src={p.image}
                alt={alt(p, album)}
                onLoad={() => setLoaded(p.id)}
                // Some full-size files are missing from the repo: show the thumbnail instead of a broken image.
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith(thumb(p)))
                    e.currentTarget.src = thumb(p);
                }}
              />
              {/* Some photos only carry a place name as their title: nothing to show for those. */}
              {p.title.includes('Focal Length') && (
                <>
                  {info === p.id && (
                    <p className="viewer-details" id="viewer-details">
                      {p.title.replace(/, /g, '\n')}
                    </p>
                  )}
                  <button
                    type="button"
                    className="viewer-info"
                    aria-label={COPY.labels.photoInfo}
                    aria-expanded={info === p.id}
                    aria-controls="viewer-details"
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
          <p className="viewer-caption">
            <span>{[p.group ?? album.name, album.when].filter(Boolean).join(', ')}</span>
          </p>
          </div>
          {strip && (
            <div className="viewer-strip" ref={stripRef} onScroll={driftBack}>
              {/* Half a strip of empty space at each end lets the first and last photo reach the middle too. */}
              <i aria-hidden="true" />
              {album.items.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  aria-label={`Photo ${i + 1}`}
                  aria-current={i + 1 === n ? 'true' : undefined}
                  style={{ ['--ar' as string]: ratio(q) }}
                  onClick={() => go(i + 1)}
                >
                  <img loading="lazy" src={thumb(q)} alt="" />
                </button>
              ))}
              <i aria-hidden="true" />
            </div>
          )}
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              className={`viewer-nav ${d < 0 ? 'viewer-prev' : 'viewer-next'}`}
              aria-label={d < 0 ? COPY.labels.previousPhoto : COPY.labels.nextPhoto}
              onClick={() => step(d)}
            >
              <svg width="11" height="18" viewBox="0 0 11 18" aria-hidden="true">
                <path
                  d={d < 0 ? 'M9 2L2 9l7 7' : 'M2 2l7 7-7 7'}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>
      )}
    </Sheet>
  );
}

// `row` is what ?photo means when no album is open: the photos in the main page row.
function AlbumSheet({ albums, row }: { albums: Album[]; row: Album }) {
  const open = useOpenSheet();
  const q = new URLSearchParams(useLocation().search);
  const album = albums.find((a) => a.key === q.get('album'));
  const n = Number(q.get('photo'));
  const shown = q.has('album') ? album : row;
  const badAlbum = q.has('album') && !album;
  const badPhoto =
    q.has('photo') &&
    !badAlbum &&
    !(shown && Number.isInteger(n) && n >= 1 && n <= shown.items.length);
  // Keep the viewer mounted after ?photo is dropped so its close transition can play.
  const last = useRef<{ album: Album; n: number } | null>(null);
  if (n > 0 && shown && !badPhoto) last.current = { album: shown, n };
  useDropParams(badAlbum || badPhoto, ...(badAlbum ? ['album', 'photo'] : ['photo']));
  if (badAlbum) return null;
  return (
    <>
      <Sheet param="album" label={album?.name ?? 'Album'}>
        {album && (
          <>
            <h3 className="album-title">{album.name}</h3>
            <p className="album-when">{count(album)}</p>
            <div className="album-rows">
              {album.items.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className="album-tile"
                  aria-label={`Open ${album.name} photo ${i + 1}`}
                  data-n={IS_LOCAL ? i + 1 : undefined}
                  style={{
                    aspectRatio: String(ratio(p)),
                    flexGrow: ratio(p) * 100,
                    flexBasis: `${ratio(p) * 320}px`,
                  }}
                  onClick={() => open('photo', String(i + 1))}
                >
                  <img loading="lazy" src={thumb(p)} alt={alt(p, album)} />
                </button>
              ))}
              <span className="album-fill" />
            </div>
          </>
        )}
      </Sheet>
      {/* Sibling, not child: a sheet's Tab trap must not see the viewer's keys. */}
      {!badPhoto && last.current && (
        <Viewer album={last.current.album} n={last.current.n} closing={n === 0} />
      )}
    </>
  );
}

// Cards in columns, each dropped into the shortest one, so photos keep their shape without big holes.
export function Masonry({ ratios, columns, children }: { ratios: number[]; columns: number; children: ReactNode[] }) {
  const cols: ReactNode[][] = Array.from({ length: columns }, () => []);
  const heights = new Array(columns).fill(0);
  ratios.forEach((r, i) => {
    const c = heights.indexOf(Math.min(...heights));
    cols[c].push(children[i]);
    heights[c] += 1 / r;
  });
  return (
    <div className="masonry">
      {cols.map((col, i) => (
        <div key={i}>{col}</div>
      ))}
    </div>
  );
}

export function useNarrow() {
  const query = '(max-width: 700px)';
  const [narrow, setNarrow] = useState(() => !!window.matchMedia?.(query).matches);
  useEffect(() => {
    const m = window.matchMedia?.(query);
    const on = () => setNarrow(!!m?.matches);
    m?.addEventListener?.('change', on);
    return () => m?.removeEventListener?.('change', on);
  }, []);
  return narrow;
}

export default function Gallery({ albums = ALBUMS }: { albums?: Album[] }) {
  const open = useOpenSheet();
  const rail = useRef<HTMLUListElement>(null);

  // A mostly-sideways swipe belongs to the rail alone: keep it from Lenis so the page does not drift up or down.
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation();
    };
    el.addEventListener('wheel', onWheel);
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const covers = albums.map((a) => a.items[Math.min(a.cover, a.items.length) - 1]);
  const row: Album = {
    key: 'highlights',
    name: 'Highlights',
    when: '',
    cover: 1,
    items: covers.map((p, i) => ({ ...p, id: `${albums[i].key}/${p.id}`, group: `${albums[i].name}, ${albums[i].when}` })),
  };
  // Every card has this one height, small enough that the widest photo still fits the screen.
  const widest = Math.max(...covers.map(ratio));

  return (
    <div className="gallery" style={{ ['--widest' as string]: widest }}>
      <ul className="gallery-rail" aria-label="Albums" ref={rail}>
        {albums.map((a, i) => {
          const cover = covers[i];
          return (
            <li key={a.key}>
              <button
                type="button"
                className="gallery-card"
                aria-label={`Open ${a.name} photo`}
                data-tile={`${row.name} ${i + 1}`}
                style={{ aspectRatio: String(ratio(cover)) }}
                onClick={() => open('photo', String(i + 1))}
              >
                <img loading="lazy" src={thumb(cover)} alt={alt(cover, a)} />
                {/* A wide photo is shown larger than its thumbnail: the full-size file fades in over it once loaded. */}
                {ratio(cover) > 1 && (
                  <img
                    className="tile-full"
                    loading="lazy"
                    src={cover.image}
                    alt=""
                    aria-hidden="true"
                    onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
                    onError={(e) => e.currentTarget.remove()}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <Link className="gallery-all" to="/photos">
        {`See all ${albums.reduce((sum, a) => sum + a.items.length, 0)} photos`}
      </Link>
      <AlbumSheet albums={albums} row={row} />
    </div>
  );
}
