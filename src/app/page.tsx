import Link from 'next/link';
import { about, site } from '@/data/site';
import { news } from '@/data/news';
import NewsList from '@/components/NewsList';

const icons: Record<string, JSX.Element> = {
  building: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16M15 9h4a1 1 0 011 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path strokeLinecap="round" d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
};

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="hero-grid relative mx-auto mt-6 flex min-h-[420px] max-w-7xl items-center overflow-hidden bg-gray-800 text-white sm:rounded-lg">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-800/60 to-primary-900/40" />
        <div className="site-container relative z-10 py-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-300">Research Project</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight drop-shadow-lg sm:text-5xl">{site.acronym}</h1>
          <h2 className="mb-6 max-w-3xl text-xl font-semibold leading-snug drop-shadow-md sm:text-2xl">{site.title}</h2>
          <p className="mb-7 max-w-2xl text-gray-300">{site.tagline}</p>
          <div className="flex flex-col items-start gap-3 text-sm sm:flex-row sm:flex-wrap sm:text-base">
            {site.highlights.map((h) => (
              <p key={h.text} className="flex items-center gap-2 rounded-md border border-white/20 bg-black/25 px-3 py-2 backdrop-blur-sm">
                <svg className="h-5 w-5 shrink-0 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {icons[h.icon]}
                </svg>
                <span>{h.text}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="home-content mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        {/* About */}
        <section className="order-2 py-10 lg:col-start-2 lg:row-start-1 lg:py-12">
          <h3 className="section-title">About the Project</h3>
          <div className="body-copy text-justify">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* News */}
        <section className="order-1 py-10 lg:col-start-1 lg:row-start-1 lg:py-12">
          <h3 className="section-title">News</h3>
          <NewsList items={news.slice(0, 5)} compact />
          {news.length > 5 && (
            <Link href="/news/" className="link mt-3 inline-block text-sm">
              All news →
            </Link>
          )}
        </section>

      </div>
    </div>
  );
}
