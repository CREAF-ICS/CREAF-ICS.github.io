// Any field in `links` is optional. Use '/papers/xxx.pdf' for PDFs placed in public/papers/.
export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  note?: string; // e.g. 'Best Paper Award'
  links?: { pdf?: string; doi?: string; code?: string; slides?: string; video?: string };
};

export const publications: Publication[] = [
  // {
  //   title: 'Paper title',
  //   authors: 'A. Author, B. Author',
  //   venue: 'Proceedings of ACM CCS',
  //   year: 2027,
  //   links: { pdf: '/papers/paper.pdf', doi: 'https://doi.org/...', code: 'https://github.com/...' },
  // },
];
