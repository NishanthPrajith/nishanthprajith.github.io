import { useState } from 'react';
import './curiosity.scss';

const forms = [
  { name: 'A little structure.', radius: 58, offset: 0 },
  { name: 'A different perspective.', radius: 105, offset: 38 },
  { name: 'Room to play.', radius: 38, offset: 72 },
];

export default function Curiosity() {
  const [form, setForm] = useState(0);
  const current = forms[form];

  return (
    <div className="curiosity">
      <span className="curiosity-note" aria-hidden="true">
        a little curiosity goes a long way ↴
      </span>
      <button
        className="curiosity-object"
        type="button"
        onClick={() => setForm((value) => (value + 1) % forms.length)}
        aria-label="Play with the sculpture: change its shape"
      >
        <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <g className="curiosity-lines">
            {Array.from({ length: 24 }, (_, index) => (
              <ellipse
                key={index}
                cx={200 + current.offset}
                cy="200"
                rx={current.radius}
                ry="156"
                transform={`rotate(${index * 7.5 + form * 30} 200 200)`}
              />
            ))}
          </g>
        </svg>
        <span className="curiosity-hint">
          Click to explore <span aria-hidden="true">↗</span>
        </span>
      </button>
      <div className="curiosity-caption">
        <span>FIG. 0{form + 1}</span>
        <span aria-live="polite">{current.name}</span>
      </div>
    </div>
  );
}
