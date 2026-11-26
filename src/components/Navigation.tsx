'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { site } from '@/data/site';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Research', href: '/research/' },
  { name: 'Team', href: '/team/' },
  { name: 'Publications', href: '/publications/' },
  { name: 'Resources', href: '/resources/' },
  { name: 'News', href: '/news/' },
];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = strip(usePathname() ?? '/');
  const isActive = (href: string) => strip(href) === pathname;

  return (
    <nav className="bg-gray-800 text-white shadow-md">
      <div className="site-container">
        <div className="flex items-center py-3">
          <Link href="/" className="mr-6 whitespace-nowrap text-lg font-bold transition-colors hover:text-primary-200">
            {site.acronym}
          </Link>

          <div className="hidden flex-1 gap-1 text-sm md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-2.5 py-1.5 transition-colors hover:bg-white/10 ${
                  isActive(item.href) ? 'bg-white/10 text-primary-200' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {site.github && (
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto hidden rounded-md border border-amber-300 bg-amber-400 px-4 py-1.5 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-amber-300 md:block"
            >
              GitHub ↗
            </a>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-auto rounded p-2 hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="pb-4 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded px-4 py-2 transition-colors hover:bg-white/10 ${
                  isActive(item.href) ? 'text-primary-200' : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            {site.github && (
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block rounded-md border border-amber-300 bg-amber-400 px-4 py-2 font-semibold text-slate-950"
              >
                GitHub ↗
              </a>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
