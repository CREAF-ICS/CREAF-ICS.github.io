export type Resource = {
  name: string;
  kind: 'Code' | 'Dataset' | 'Testbed' | 'Tool' | 'Document';
  description: string;
  url?: string;
};

export const resources: Resource[] = [
  // { name: 'tool-name', kind: 'Code', description: 'Short description.', url: 'https://github.com/...' },
];
