import type { Metadata } from 'next';
import { about } from '@/data/site';

export const metadata: Metadata = { title: 'Research' };

export default function Research() {
  return (
    <div className="site-page">
      <h1 className="page-title">Research</h1>

      <section className="content-section">
        <h2 className="section-title">Overview</h2>
        <div className="body-copy text-justify">
          <p>{about[0]}</p>
        </div>
      </section>

      <section className="content-section">
        <h2 className="section-title">Self-Upgrading Defense-in-Depth</h2>
        <div className="body-copy text-justify">
          <p>{about[1]}</p>
        </div>
      </section>
    </div>
  );
}
