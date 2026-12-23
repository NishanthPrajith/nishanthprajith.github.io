import './main.scss';

import { Helmet } from 'react-helmet-async';

import { COPY } from '../../data/copy';
import Chapters from './components/chapters/chapters';

export default function MainPage() {
  return (
    <div className="page">
      <Helmet>
        <title>{COPY.site.title}</title>
        <meta name="description" content={COPY.site.description} />
        <meta property="og:title" content={COPY.site.title} />
        <meta property="og:description" content={COPY.site.description} />
      </Helmet>

      <main className="main">
        <Chapters />
      </main>
    </div>
  );
}
