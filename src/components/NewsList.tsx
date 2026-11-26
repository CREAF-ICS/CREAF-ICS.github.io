import { NewsItem } from '@/data/news';
import { formatDate } from '@/lib/asset';

export default function NewsList({ items, compact = false }: { items: NewsItem[]; compact?: boolean }) {
  if (items.length === 0) return <p className="empty-note">No news yet.</p>;
  return (
    <ul className="space-y-4">
      {items.map((n, i) => (
        <li
          key={i}
          className={`border-b border-gray-200 pb-3 last:border-0 ${
            compact ? 'text-sm' : 'flex flex-col gap-1 sm:flex-row sm:gap-6'
          }`}
        >
          <span className={`block font-bold text-primary-700 ${compact ? 'mb-1' : 'shrink-0 sm:w-32'}`}>
            {formatDate(n.date)}
          </span>
          <span className="block text-gray-700">
            {n.text}
            {n.link && (
              <>
                {' '}
                <a href={n.link.href} className="link" target="_blank" rel="noopener noreferrer">
                  {n.link.label}
                </a>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
