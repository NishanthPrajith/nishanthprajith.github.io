import { CarouselCardItem } from './types';
import { parisGalleryItems } from './gallery/paris';
import { eiffelTowerGalleryItems } from './gallery/eiffel-tower';
import { palaisGarnierGalleryItems } from './gallery/palais-garnier';
import { louvreGalleryItems } from './gallery/louvre';
import { versaillesGalleryItems } from './gallery/versailles';
import { londonGalleryItems } from './gallery/london';
import { windsorCastleGalleryItems } from './gallery/windsor-castle';
import { stPaulsCathedralGalleryItems } from './gallery/st-pauls-cathedral';
import { sevenSistersGalleryItems } from './gallery/seven-sisters';
import { portugalGalleryItems } from './gallery/portugal';
import { duomoDiMilanoGalleryItems } from './gallery/duomo-di-milano';
import { londonChristmasGalleryItems } from './gallery/london-christmas';
import { milanGalleryItems } from './gallery/milan';
import { sforzescoCastleGalleryItems } from './gallery/sforzesco-castle';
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
    key: 'duomo-di-milano',
    name: 'Duomo di Milano',
    when: 'Nov 2026',
    cover: 27,
    items: duomoDiMilanoGalleryItems,
  },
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
    key: 'milan',
    name: 'Milan',
    when: 'Nov 2026',
    cover: 2,
    items: milanGalleryItems,
  },
  {
    key: 'versailles',
    name: 'Versailles',
    when: 'Aug 2026',
    cover: 24,
    items: versaillesGalleryItems,
  },
  {
    key: 'portugal',
    name: 'Portugal',
    when: 'Oct 2026',
    cover: 26, // was 27; one dropped photo sits before it
    items: portugalGalleryItems,
  },
  {
    key: 'london',
    name: 'London',
    when: 'Dec 2025',
    cover: 4, // was 7; three moved photos sat before it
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
    key: 'st-pauls-cathedral',
    name: "St Paul's Cathedral",
    when: 'Dec 2025',
    cover: 3, // the old photo 12, after it moved to the top
    items: stPaulsCathedralGalleryItems,
  },
  {
    key: 'seven-sisters',
    name: 'Seven Sisters',
    when: 'May 2026',
    cover: 8,
    items: sevenSistersGalleryItems,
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
  {
    key: 'sforzesco-castle',
    name: 'Sforzesco Castle',
    when: 'Nov 2026',
    cover: 31,
    coverPosition: '50% 25%',
    items: sforzescoCastleGalleryItems,
  },
  {
    key: 'london-christmas',
    name: 'London Christmas',
    when: 'Dec 2026',
    cover: 3,
    items: londonChristmasGalleryItems,
  },
];
