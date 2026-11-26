import type { Metadata } from 'next';
import { publications } from '@/data/publications';
import { asset } from '@/lib/asset';

export const metadata: Metadata = { title: 'Publications' };

const linkLabels = { pdf: 'PDF', doi: 'DOI', code: 'Code', slides: 'Slides', video: 'Video' } as const;

export default function Publications() {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);

  return (
    <div className="site-page">
      <h1 className="page-title">Publications</h1>
      {years.length === 0 && <p className="empty-note">Publications will be listed here.</p>}
      {years.map((year) => (
        <section key={year} className="content-section">
          <h2 className="section-title">{year}</h2>
          <ol className="space-y-5">
            {publications
              .filter((p) => p.year === year)
              .map((p) => (
                <li key={p.title} className="border-l-2 border-primary-200 pl-4">
                  <p className="font-semibold text-gray-900">{p.title}</p>
                  <p className="text-sm text-gray-700">{p.authors}</p>
                  <p className="text-sm italic text-gray-600">
                    {p.venue}
                    {p.note && <span className="ml-2 not-italic font-semibold text-amber-600">{p.note}</span>}
                  </p>
                  {p.links && (
                    <p className="mt-1 flex flex-wrap gap-2 text-xs">
                      {(Object.keys(linkLabels) as (keyof typeof linkLabels)[])
                        .filter((k) => p.links?.[k])
                        .map((k) => {
                          const href = p.links![k]!;
                          return (
                            <a
                              key={k}
                              href={href.startsWith('/') ? asset(href) : href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded border border-primary-300 px-2 py-0.5 font-semibold text-primary-700 hover:bg-primary-50"
                            >
                              {linkLabels[k]}
                            </a>
                          );
                        })}
                    </p>
                  )}
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
