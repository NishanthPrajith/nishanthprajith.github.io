import { CarouselCardItem } from './types';
import { silverstoneGalleryItems } from './gallery/silverstone';
import { versaillesGalleryItems } from './gallery/versailles';
import { scotlandGalleryItems } from './gallery/scotland';
import { parisGalleryItems } from './gallery/paris';
import { londonGalleryItems } from './gallery/london';
import { eiffelTowerGalleryItems } from './gallery/eiffel-tower';
import { palaisGarnierGalleryItems } from './gallery/palais-garnier';
import { louvreGalleryItems } from './gallery/louvre';
import { windsorCastleGalleryItems } from './gallery/windsor-castle';

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr];
  let s = seed;
  const random = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const EVENT_CARDS: CarouselCardItem[] = seededShuffle<CarouselCardItem>(
  [
    ...versaillesGalleryItems,
    ...silverstoneGalleryItems,
    ...scotlandGalleryItems,
    ...parisGalleryItems,
    ...eiffelTowerGalleryItems,
    ...londonGalleryItems,
    ...palaisGarnierGalleryItems,
    ...louvreGalleryItems,
    ...windsorCastleGalleryItems,
  ],
  34
);
