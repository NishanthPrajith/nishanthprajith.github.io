import './carousel.scss';

import CarouselCard from '../carousel-card/carousel-card';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CarouselCardItem, ViewerSelection } from '../../../../data/types';
import { groupGalleryCarouselStacks } from '../../../../utils/group-gallery-carousel-stacks';

const DEFAULT_STACK_GAP_PX = 20;
const DRAG_CLICK_THRESHOLD_PX = 8;

function parseGapPx(gapValue: string) {
  const gapPx = Number.parseFloat(gapValue.split(' ')[0] ?? '');
  return Number.isNaN(gapPx) ? DEFAULT_STACK_GAP_PX : gapPx;
}

type Props = {
  items: CarouselCardItem[];
  variant?: 'project' | 'photo-gallery';
  style?: React.CSSProperties;
  onItemClick?: (item: CarouselCardItem) => void;
  onViewerSelect?: (selection: ViewerSelection) => void;
};

export default function Carousel({
  items,
  variant = 'project',
  style = {},
  onItemClick,
  onViewerSelect,
}: Props) {
  // Refs
  const trackRef = useRef<HTMLDivElement>(null);
  const isPointerDown = useRef(false);
  const pointerStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const didDragRef = useRef(false);
  const activePointerId = useRef<number | null>(null);

  const itemsKey = items.map((item) => item.id).join('|');

  // States
  const [itemStacks, setItemStacks] = useState<CarouselCardItem[][]>(() =>
    items.map((item) => [item])
  );
  const [isGrabbing, setIsGrabbing] = useState(false);

  const endDrag = () => {
    isPointerDown.current = false;
    setIsGrabbing(false);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) {
      return;
    }

    const container = trackRef.current;
    if (!container) {
      return;
    }

    isPointerDown.current = true;
    didDragRef.current = false;
    pointerStartX.current = event.pageX;
    scrollStartLeft.current = container.scrollLeft;
    activePointerId.current = event.pointerId;

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (
        moveEvent.pointerId !== activePointerId.current ||
        !isPointerDown.current
      ) {
        return;
      }

      const deltaX = moveEvent.pageX - pointerStartX.current;

      if (Math.abs(deltaX) > DRAG_CLICK_THRESHOLD_PX) {
        didDragRef.current = true;
        setIsGrabbing(true);
      }

      if (!didDragRef.current) {
        return;
      }

      moveEvent.preventDefault();
      container.scrollLeft = scrollStartLeft.current - deltaX;
    };

    const onPointerEnd = (endEvent: PointerEvent) => {
      if (endEvent.pointerId !== activePointerId.current) {
        return;
      }

      const scrolled = Math.abs(container.scrollLeft - scrollStartLeft.current);
      if (scrolled > DRAG_CLICK_THRESHOLD_PX) {
        didDragRef.current = true;
        setIsGrabbing(true);
      }

      activePointerId.current = null;
      endDrag();

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerEnd);
    window.addEventListener('pointercancel', onPointerEnd);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!didDragRef.current) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    didDragRef.current = false;
  };

  useLayoutEffect(() => {
    if (variant !== 'photo-gallery') {
      setItemStacks(items.map((item) => [item]));
      return;
    }

    const track = trackRef.current;
    const gap = track
      ? parseGapPx(getComputedStyle(track).gap)
      : DEFAULT_STACK_GAP_PX;

    setItemStacks(groupGalleryCarouselStacks(items, gap));
  }, [items, itemsKey, variant]);

  useEffect(() => {
    const track = trackRef.current;
    track?.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [itemsKey, variant]);

  useEffect(() => {
    const track = trackRef.current;
    const firstItem = track?.querySelector('.carousel-item');

    if (firstItem && track) {
      track.style.paddingInline = `calc(50dvw - ${firstItem.getBoundingClientRect().width / 2}px)`;
    }
  }, [itemsKey, variant, itemStacks]);

  return (
    <section className="carousel-section" style={style}>
      <div className="carousel">
        <div
          ref={trackRef}
          className={[
            'carousel-track',
            isGrabbing ? 'carousel-track-grabbing' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          tabIndex={0}
          data-variant={variant}
          style={
            variant === 'photo-gallery'
              ? {
                  alignItems: 'flex-end',
                }
              : {}
          }
          onPointerDown={handlePointerDown}
          onClickCapture={handleClickCapture}
        >
          {itemStacks.map((stack) => (
            <div
              key={stack.map((item) => item.id).join('-')}
              className={
                stack.length > 1
                  ? 'carousel-item carousel-item-stack'
                  : 'carousel-item'
              }
            >
              {stack.map((item) => (
                <CarouselCard
                  key={item.id}
                  item={item}
                  variant={variant}
                  onItemClick={onItemClick}
                  onViewerSelect={onViewerSelect}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
