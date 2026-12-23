import './error.scss';

import { useEffect, useRef } from 'react';
import { useHistory } from 'react-router';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

function ErrorEyes() {
  const root = useRef<HTMLDivElement>(null);

  // Pupils look toward the cursor: position as -1..1 across the window, applied through CSS variables.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      root.current?.style.setProperty('--px', String((e.clientX / window.innerWidth - 0.5) * 2));
      root.current?.style.setProperty('--py', String((e.clientY / window.innerHeight - 0.5) * 2));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div ref={root} className="error-eyes" aria-hidden="true">
      <svg viewBox="46 22 164 72" xmlns="http://www.w3.org/2000/svg">
        <g className="error-eyes-eye error-eyes-eye-left">
          <path
            d="M 52 58 C 48 32, 72 24, 95 28 C 118 32, 124 52, 118 72 C 110 88, 82 92, 62 78 C 48 68, 50 58, 52 58 Z"
            fill="white"
          />
          <circle className="error-eyes-pupil" cx="88" cy="50" r="7.5" fill="var(--black-color)" />
        </g>
        <g className="error-eyes-eye error-eyes-eye-right">
          <path
            d="M 148 48 C 146 32, 162 26, 178 28 C 198 30, 206 44, 204 58 C 200 72, 182 76, 166 68 C 152 60, 150 52, 148 48 Z"
            fill="white"
          />
          <circle className="error-eyes-pupil" cx="178" cy="46" r="5.5" fill="var(--black-color)" />
        </g>
      </svg>
    </div>
  );
}

export default function ErrorPage() {
  // Hooks
  const history = useHistory();

  return (
    <div className="error-page" onClick={() => history.push('/')}>
      <Helmet>
        <title>404 - Page Not Found</title>
        <meta name="description" content="Error page" />
      </Helmet>
      <section className="error">
        <section className="error-content">
          <ErrorEyes />
          <p className="error-message">
            <span>Oops! Looks like you are lost.</span>
            <span>
              Click anywhere to{' '}
              <Link to="/" onClick={(e) => e.stopPropagation()}>
                go back to the home page
              </Link>
              .
            </span>
          </p>
        </section>
      </section>
    </div>
  );
}
