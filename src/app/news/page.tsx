import type { Metadata } from 'next';
import { news } from '@/data/news';
import NewsList from '@/components/NewsList';

export const metadata: Metadata = { title: 'News' };

export default function News() {
  return (
    <div className="site-page">
      <h1 className="page-title">News</h1>
      <NewsList items={news} />
    </div>
  );
}
