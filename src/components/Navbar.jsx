import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

function getInitialDark() {
  if (typeof window === 'undefined') return false;
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark') return true;
  if (attr === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function Navbar() {
  const [dark, setDark] = useState(getInitialDark);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const nextDark = !dark;
    const nextTheme = nextDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // ignore storage errors
    }
    setDark(nextDark);
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)] border-b-2 border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 font-display font-bold text-base tracking-tight text-[var(--ink)]"
        >
          <span className="inline-grid place-items-center w-8 h-8 bg-[var(--yellow)] text-[#0B0B0C] border-2 border-[var(--border)] shadow-[2px_2px_0_var(--shadow)] font-mono text-xs font-bold transition-all duration-100 group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none">
            AM
          </span>
          <span className="tracking-tight">AYUSH.MISHRA</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-semibold uppercase tracking-wide px-3 py-1.5 border-2 border-transparent text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] hover:border-[var(--border)] transition-colors duration-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="nb-btn bg-[var(--surface)] text-[var(--ink)] px-3 py-1.5"
          >
            {dark ? 'Light' : 'Dark'}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex nb-btn bg-[var(--coral)] text-[#0B0B0C] px-3.5 py-1.5"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="nb-btn md:hidden bg-[var(--surface)] text-[var(--ink)] px-3 py-1.5"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="md:hidden border-t-2 border-[var(--border)] bg-[var(--surface)] px-5 py-3 grid gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-xs font-bold uppercase px-3 py-2 bg-[var(--bg)] text-[var(--ink)] border-2 border-[var(--border)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="nb-btn w-full bg-[var(--coral)] text-[#0B0B0C]"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
