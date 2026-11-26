import type { Metadata } from 'next';
import { team, Member } from '@/data/team';
import { asset } from '@/lib/asset';

export const metadata: Metadata = { title: 'Team' };

const initials = (name: string) =>
  name.replace(/^TODO:\s*/, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '?';

function MemberCard({ m }: { m: Member }) {
  const name = m.url ? (
    <a href={m.url} target="_blank" rel="noopener noreferrer" className="link">
      {m.name}
    </a>
  ) : (
    m.name
  );
  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 p-4">
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(m.photo)} alt={m.name} className="h-20 w-20 shrink-0 rounded-full object-cover" />
      ) : (
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xl font-bold text-primary-800">
          {initials(m.name)}
        </div>
      )}
      <div>
        <p className="font-semibold text-gray-900">{name}</p>
        <p className="text-sm text-primary-700">{m.role}</p>
        <p className="text-sm text-gray-600">{m.affiliation}</p>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <div className="site-page">
      <h1 className="page-title">Team</h1>
      {team
        .filter((g) => g.members.length > 0)
        .map((g) => (
          <section key={g.title} className="content-section">
            <h2 className="section-title">{g.title}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {g.members.map((m) => (
                <MemberCard key={m.name} m={m} />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}
