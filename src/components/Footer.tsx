import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-800 text-white">
      <div className="site-container py-6">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          <div>
            <h4 className="mb-3 text-base font-bold">{site.acronym}</h4>
            <p className="text-sm text-gray-300">{site.title}</p>
          </div>
          <div>
            <h4 className="mb-3 text-base font-bold">Funding</h4>
            <p className="text-sm text-gray-300">
              {site.funding.agency}
              <br />
              {site.funding.programme}
              <br />
              Grant No. {site.funding.grantNo}
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-base font-bold">Contact</h4>
            <ul className="space-y-1 text-sm text-gray-300">
              {site.contacts.map((c) => (
                <li key={c.email}>
                  {c.name}
                  <br />
                  <a href={`mailto:${c.email}`} className="transition-colors hover:text-white">
                    {c.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-xs leading-5 text-gray-400">{site.funding.acknowledgement}</p>
        <div className="mt-4 border-t border-gray-700 pt-3 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} {site.acronym} Project
        </div>
      </div>
    </footer>
  );
}
