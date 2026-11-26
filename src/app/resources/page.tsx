import type { Metadata } from 'next';
import { resources } from '@/data/resources';

export const metadata: Metadata = { title: 'Resources' };

export default function Resources() {
  return (
    <div className="site-page">
      <h1 className="page-title">Resources</h1>
      <p className="body-copy mb-8">Open-source code, datasets and testbed descriptions produced by the project.</p>
      {resources.length === 0 ? (
        <p className="empty-note">Resources will be released here as the project progresses.</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map((r) => (
            <div key={r.name} className="border-t-2 border-primary-700 p-5">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-600">{r.kind}</p>
              <h2 className="mb-2 font-bold text-primary-900">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">
                    {r.name} ↗
                  </a>
                ) : (
                  r.name
                )}
              </h2>
              <p className="text-sm text-gray-600">{r.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
