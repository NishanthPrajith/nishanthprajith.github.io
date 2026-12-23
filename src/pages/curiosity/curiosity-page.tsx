import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Curiosity from './curiosity';
import './curiosity-page.scss';

export default function CuriosityPage() {
  return (
    <main className="curiosity-page">
      <Helmet>
        <title>A little curiosity — Nishanth Prajith</title>
        <meta name="theme-color" content="#f7f5ee" />
      </Helmet>
      <Link className="curiosity-back" to="/">
        ← Back to portfolio
      </Link>
      <h1 className="curiosity-page-title">A little curiosity</h1>
      <Curiosity />
    </main>
  );
}
