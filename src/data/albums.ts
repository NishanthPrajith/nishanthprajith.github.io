import { CarouselCardItem } from './types';
import { parisGalleryItems } from './gallery/paris';
import { eiffelTowerGalleryItems } from './gallery/eiffel-tower';
import { palaisGarnierGalleryItems } from './gallery/palais-garnier';
import { louvreGalleryItems } from './gallery/louvre';
import { versaillesGalleryItems } from './gallery/versailles';
import { londonGalleryItems } from './gallery/london';
import { windsorCastleGalleryItems } from './gallery/windsor-castle';
import { scotlandGalleryItems } from './gallery/scotland';
import { silverstoneGalleryItems } from './gallery/silverstone';

export type Album = {
  key: string; // used in the URL: ?album=<key>
  name: string;
  when: string; // "Month Year"
  cover: number; // 1-based position in items
  coverPosition?: string; // CSS object-position for the card crop, e.g. '50% 80%'
  items: CarouselCardItem[];
};

// Adding an album is one entry here. Covers and dates are placeholders (ticket 04).
export const ALBUMS: Album[] = [
  {
    key: 'paris',
    name: 'Paris',
    when: 'Aug 2026',
    cover: 23,
    coverPosition: '50% 75%',
    items: [
      ...parisGalleryItems,
      ...eiffelTowerGalleryItems,
      ...palaisGarnierGalleryItems,
      ...louvreGalleryItems,
    ],
  },
  {
    key: 'versailles',
    name: 'Versailles',
    when: 'Aug 2026',
    cover: 24,
    items: versaillesGalleryItems,
  },
  {
    key: 'london',
    name: 'London',
    when: 'Dec 2025',
    cover: 7,
    items: londonGalleryItems,
  },
  {
    key: 'windsor-castle',
    name: 'Windsor Castle',
    when: 'Dec 2025',
    cover: 5,
    items: windsorCastleGalleryItems,
  },
  {
    key: 'scotland',
    name: 'Scotland',
    when: 'Jun 2026',
    cover: 4,
    items: scotlandGalleryItems,
  },
  {
    key: 'silverstone',
    name: 'Silverstone',
    when: 'Jul 2026',
    cover: 2,
    items: silverstoneGalleryItems,
  },
];
