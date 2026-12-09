import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: '01. Projects', href: '#projects' },
  { label: '02. Experience', href: '#experience' },
  { label: '03. Stack', href: '#skills' },
  { label: '04. Education', href: '#credentials' },
  { label: '05. Contact', href: '#contact' },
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
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      if (!document.documentElement.getAttribute('data-theme')) {
        setDark(media.matches);
      }
    };
    media.addEventListener('change', handleMediaChange);
    return () => media.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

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
    <header className="sticky top-0 z-50 bg-[var(--bg)] border-b-[3px] border-[var(--border)]">
      <div className="max-w-[1160px] mx-auto px-6 h-[70px] flex items-center justify-between gap-4">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 font-display font-bold text-[1.15rem] tracking-[-0.02em] text-[var(--ink)]"
        >
          <span className="inline-grid place-items-center w-[38px] h-[38px] bg-[var(--yellow)] text-[#0B0B0C] border-[2.5px] border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] font-mono font-bold text-[0.95rem] transition-all duration-100 group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:shadow-[1px_1px_0_var(--shadow)] rounded-none">
            AM
          </span>
          <span>AYUSH MISHRA</span>
        </a>

        <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-mono text-[0.82rem] font-semibold uppercase tracking-[0.03em] px-3 py-2 border-2 transition-colors duration-100 rounded-none ${
                  isActive
                    ? 'bg-[var(--yellow)] text-[#0B0B0C] border-[var(--border)]'
                    : 'border-transparent text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] hover:border-[var(--border)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="nb-icon-btn"
          >
            <span>{dark ? 'LIGHT' : 'DARK'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            className="nb-icon-btn md:hidden"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-drawer"
          className="md:hidden border-t-[2.5px] border-[var(--border)] bg-[var(--surface)] px-6 pt-4 pb-5 grid gap-2.5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-[0.9rem] font-bold uppercase px-3.5 py-3 bg-[var(--bg)] text-[var(--ink)] border-2 border-[var(--border)] shadow-[3px_3px_0_var(--shadow)] hover:bg-[var(--yellow)] hover:text-[#0B0B0C] transition-colors duration-100 rounded-none"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
