import { COPY } from '../../data/copy';
import BottomSheet from '../bottom-sheet/bottom-sheet';
import './sheet.scss';
import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useHistory, useLocation } from 'react-router-dom';

const CLOSE_MS = 360;
const FOCUSABLE =
  'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

// The control that opened the sheet, remembered at click time so focus can return to it.
let lastOpener: HTMLElement | null = null;

// Open a sheet: push the query param so Back closes it.
export function useOpenSheet() {
  const history = useHistory();
  const { pathname, search } = useLocation();
  return (param: string, value = '1') => {
    lastOpener = document.activeElement as HTMLElement | null;
    const q = new URLSearchParams(search);
    q.set(param, value);
    history.push({ pathname, search: `?${q}`, state: { sheet: true } });
  };
}

// A deep link with a bad value opens nothing: drop its params in place.
export function useDropParams(bad: boolean, ...params: string[]) {
  const history = useHistory();
  const { pathname, search, state } = useLocation();
  const names = params.join();
  useEffect(() => {
    if (!bad) return;
    const q = new URLSearchParams(search);
    names.split(',').forEach((n) => q.delete(n));
    const s = q.toString();
    history.replace({ pathname, search: s ? `?${s}` : '', state });
  }, [bad, names, history, pathname, search, state]);
}

// 'bottom' is the reference BottomSheet (slides up, page scales back); 'full' is a
// plain full-screen overlay, used for the photo viewer on top of an album sheet.
type SheetProps = { param: string; label: string; children: ReactNode; variant?: 'bottom' | 'full' };

export default function Sheet({ param, label, children, variant = 'bottom' }: SheetProps) {
  const full = variant === 'full';
  const history = useHistory();
  const location = useLocation();
  const open = new URLSearchParams(location.search).has(param);
  const [closing, setClosing] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const close = () => {
    // Opened in-app: step back. Deep link: drop the param in place.
    if ((location.state as { sheet?: boolean } | undefined)?.sheet) {
      history.goBack();
      return;
    }
    const q = new URLSearchParams(location.search);
    q.delete(param);
    const s = q.toString();
    history.replace({ pathname: location.pathname, search: s ? `?${s}` : '' });
  };

  useLayoutEffect(() => {
    if (!open) return;
    const active = document.activeElement as HTMLElement | null;
    opener.current = active && active !== document.body ? active : lastOpener;
    const prevOverflow = document.body.style.overflow;
    if (full) {
      root.current?.querySelector<HTMLElement>('.sheet-close')?.focus();
      document.body.style.overflow = 'hidden';
      document.body.classList.add('gallery-viewer-open');
    } else {
      document.querySelector<HTMLElement>('.bottom-sheet-close')?.focus();
    }
    return () => {
      opener.current?.focus();
      if (!full) return;
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('gallery-viewer-open');
      setClosing(true);
      setTimeout(() => setClosing(false), CLOSE_MS);
    };
  }, [open, full]);

  // Viewer: Esc closes it even when a click moved focus off the dialog (capture, so the album sheet below stays open).
  useLayoutEffect(() => {
    if (!full || !open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      close();
    };
    window.addEventListener('keydown', onEsc, true);
    return () => window.removeEventListener('keydown', onEsc, true);
  });

  // Bottom sheet: keep Tab inside the dialog (Esc is handled by BottomSheet itself).
  useEffect(() => {
    if (full || !open) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || document.body.classList.contains('gallery-viewer-open')) return;
      const dialog = document.querySelector('.bottom-sheet-portal');
      const items = Array.from(dialog?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(
        (el) => !el.classList.contains('bottom-sheet-backdrop')
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog!.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onTab);
    return () => window.removeEventListener('keydown', onTab);
  }, [full, open]);

  if (!full) {
    return (
      <BottomSheet isOpen={open} onClose={close} ariaLabel={label} contentClassName="sheet-tokens">
        {children}
      </BottomSheet>
    );
  }

  const shown = open || closing;
  if (!shown) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Tab') {
      const items = root.current!.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !root.current!.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return createPortal(
    <div
      ref={root}
      className={`sheet${open ? '' : ' is-closing'}`}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        // A click on the empty backdrop (not the photo, caption or buttons) closes the viewer.
        const t = e.target as HTMLElement;
        if (open && (t === e.currentTarget || t.classList.contains('viewer') || t.classList.contains('viewer-stage'))) close();
      }}
    >
      <button type="button" className="sheet-close" aria-label={COPY.labels.close} onClick={close}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      {children}
    </div>,
    document.body
  );
}
