// `photo` is a path under /public, e.g. '/img/team/jane.jpg' (square, ≥ 300px).
// Without a photo, the member's initials are shown instead.
export type Member = {
  name: string;
  role: string;
  affiliation: string;
  url?: string;
  photo?: string;
};

export type TeamGroup = { title: string; members: Member[] };

export const team: TeamGroup[] = [
  {
    title: 'Principal Investigator',
    members: [
      { name: 'TODO: Name', role: 'Principal Investigator', affiliation: 'TODO: Institution', url: '' },
    ],
  },
  {
    title: 'Researchers & Students',
    members: [
      // { name: 'Jane Doe', role: 'PhD Student', affiliation: 'University of X' },
    ],
  },
  {
    title: 'Collaborators',
    members: [
      // { name: 'John Smith', role: 'Collaborator', affiliation: 'University of Y', url: 'https://...' },
    ],
  },
];
