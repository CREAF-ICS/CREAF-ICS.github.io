// Newest first. `date` is YYYY-MM-DD. `link` is optional.
export type NewsItem = {
  date: string;
  text: string;
  link?: { href: string; label: string };
};

export const news: NewsItem[] = [
  { date: '2026-11-01', text: 'Project launched.' },
];
