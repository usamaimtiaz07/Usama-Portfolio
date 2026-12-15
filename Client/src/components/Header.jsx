import { useState, useEffect } from 'react';
import { portfolio } from '../data/portfolio';

const nav = portfolio.nav || [];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink/75 backdrop-blur-2xl border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-snow transition-colors hover:text-accent-bright"
          data-cursor="hover"
        >
          UI<span className="text-sand">.</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="text-[13px] font-medium tracking-wide text-muted transition-colors hover:text-snow"
                data-cursor="hover"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-white/15 px-5 py-2 text-[13px] font-semibold text-snow transition hover:border-sand hover:text-sand lg:inline-flex"
          data-cursor="hover"
        >
          Let&apos;s talk
        </a>

        <button
          type="button"
          className="rounded-lg p-2 text-muted transition-colors hover:text-snow lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full min-h-[70vh] border-b border-line bg-ink/98 px-6 py-10 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-2">
            {nav.map(({ href, label }, i) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display block py-3 text-3xl font-bold text-snow transition hover:text-accent-bright"
                >
                  <span className="mr-3 text-sm font-medium text-muted">0{i + 1}</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
