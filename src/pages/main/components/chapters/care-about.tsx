import { ReactNode, useId } from 'react';
import { ALBUMS } from '../../../../data/albums';
import { COPY } from '../../../../data/copy';

function Pitch() {
  return (
    <svg viewBox="0 0 200 130" width="100%" height="100%" aria-hidden="true">
      <rect width="200" height="130" fill="#2f8f4e" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={i * 40} width="20" height="130" fill="#35a057" />
      ))}
      <g fill="none" stroke="#fff" strokeWidth="1.5" opacity=".9">
        <rect x="10" y="10" width="180" height="110" />
        <line x1="100" y1="10" x2="100" y2="120" />
        <circle cx="100" cy="65" r="16" />
        <rect x="10" y="38" width="26" height="54" />
        <rect x="164" y="38" width="26" height="54" />
      </g>
    </svg>
  );
}

// The photography hover shows the Paris album cover, so it follows the cover setting.
const paris = ALBUMS.find((a) => a.key === 'paris')!;
const parisCover = paris.items[paris.cover - 1].photo!.thumbnail;

// Placeholder artefacts for the owner to replace.
const ARTEFACTS: Record<string, { image?: string; node?: ReactNode; bg?: string }> = {
  coding: { image: '/images/car-detection-app/car-detection.jpg', bg: '#D7191E' },
  F1: { image: '/photos/british-grand-prix/thumbs/silverstone-7.jpg' },
  football: { node: <Pitch /> },
  photography: { image: parisCover },
  design: {
    node: (
      <span className="artefact-type">
        <b>Aa</b>
        <span>Inter 500</span>
      </span>
    ),
  },
};

// An inline word that reveals a small artefact on hover, focus or tap.
function Word({ name }: { name: keyof typeof ARTEFACTS }) {
  const id = useId();
  const a = ARTEFACTS[name];
  return (
    <span className="care-word">
      <button type="button" aria-describedby={id}>
        {name}
      </button>
      <span
        id={id}
        role="tooltip"
        className="artefact"
        style={
          a.image
            ? { backgroundImage: `url(${a.image})`, backgroundColor: a.bg }
            : undefined
        }
      >
        {a.node}
      </span>
    </span>
  );
}

export default function CareAbout() {
  return (
    <>
      <p data-read>
        {COPY.care[0]} <Word name="coding" />,{' '}
        <Word name="F1" />, <Word name="football" />,{' '}
        <Word name="photography" /> and <Word name="design" />.
      </p>
      <p data-read>{COPY.care[1]}</p>
    </>
  );
}
