import './gallery.scss';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { COPY } from '../../../../data/copy';
import Sheet, { useDropParams, useOpenSheet } from '../../../../components/sheet/sheet';
import { Album, ALBUMS } from '../../../../data/albums';
import { CarouselCardItem } from '../../../../data/types';

const ratio = (p: CarouselCardItem) => p.photo?.aspectRatio || 1.5;
const thumb = (p: CarouselCardItem) => p.photo?.thumbnail || p.image;
const alt = (p: CarouselCardItem, a: Album) => p.alt ?? a.name;
// Photo numbers on the tiles are a local aid for picking photos; they never show on the live site.
const IS_LOCAL = window.location.hostname === 'localhost';
const count = (a: Album) => `${a.when}, ${a.items.length} photos`;

function Viewer({ album, n, closing }: { album: Album; n: number; closing: boolean }) {
  const history = useHistory();
  const location = useLocation();
  const total = album.items.length;
  const p = album.items[n - 1];
  const [loaded, setLoaded] = useState<string | null>(null);

  // Open from the clicked tile: the photo grows out of its thumbnail's position (FLIP). Only on the first open.
  const flipped = useRef(false);
  const stage = useCallback(
    (el: HTMLDivElement | null) => {
      // Not while closing: Sheet mounts its closing copy fresh, which must not replay the open.
      if (!el || flipped.current || closing) return;
      flipped.current = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !el.animate) return;
      const tile = document.querySelector<HTMLElement>(
        `.album-tile[aria-label="Open ${album.name} photo ${n}"]`
      );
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
    [album.name, n, closing]
  );

  // Close: the photo flies back onto its thumbnail while the backdrop fades (the reverse of the open).
  // Wait a frame: Sheet only renders its closing state after this effect has run.
  useEffect(() => {
    if (!closing) return;
    flipped.current = false; // the viewer stays mounted after closing: let the next open fly out of its tile again
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = requestAnimationFrame(() => {
      const tile = document.querySelector<HTMLElement>(`.album-tile[aria-label="Open ${album.name} photo ${n}"]`);
      const photo = document.querySelector<HTMLElement>('.sheet .viewer-photo');
      if (!tile || !photo || !photo.animate) return;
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
  }, [closing, album.name, n]);

  const step = (d: number) => {
    const q = new URLSearchParams(location.search);
    q.set('photo', String(((n - 1 + d + total) % total) + 1));
    history.replace({ ...location, search: `?${q}` });
  };

  // Preload only the neighbours.
  useEffect(() => {
    [n - 2 + total, n].forEach((i) => {
      new Image().src = album.items[i % total].image;
    });
  }, [album, n, total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <Sheet param="photo" variant="full" label={`${album.name} photo`}>
      {p && (
        <div className="viewer">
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
            </div>
          <p className="viewer-caption">
            <span>{`${p.group ?? album.name}, ${album.when}`}</span>
            <span>{p.title}</span>
          </p>
          </div>
        </div>
      )}
    </Sheet>
  );
}

function AlbumSheet({ albums }: { albums: Album[] }) {
  const open = useOpenSheet();
  const q = new URLSearchParams(useLocation().search);
  const album = albums.find((a) => a.key === q.get('album'));
  const n = Number(q.get('photo'));
  // Keep the viewer mounted after ?photo is dropped so its close transition can play.
  const lastN = useRef(0);
  if (n > 0) lastN.current = n;
  const badAlbum = q.has('album') && !album;
  const badPhoto =
    q.has('photo') &&
    !badAlbum &&
    !(album && Number.isInteger(n) && n >= 1 && n <= album.items.length);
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
      {album && !badPhoto && lastN.current > 0 && lastN.current <= album.items.length && (
        <Viewer album={album} n={n || lastN.current} closing={n === 0} />
      )}
    </>
  );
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

  return (
    <div className="gallery">
      <ul className="gallery-rail" aria-label="Albums" ref={rail}>
        {albums.map((a) => {
          const cover = a.items[Math.min(a.cover, a.items.length) - 1];
          return (
            <li key={a.key}>
              <button
                type="button"
                className="gallery-card"
                aria-label={`Open ${a.name}`}
                onClick={() => open('album', a.key)}
              >
                <img
                  loading="lazy"
                  src={thumb(cover)}
                  alt={alt(cover, a)}
                  style={{ objectPosition: a.coverPosition }}
                />
                <span>{a.name}</span>
                <em>{count(a)}</em>
              </button>
            </li>
          );
        })}
      </ul>
      <AlbumSheet albums={albums} />
    </div>
  );
}
