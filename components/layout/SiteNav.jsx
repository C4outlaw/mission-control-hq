'use client';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';


export default function SiteNav({ links }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const items = links || [
    { href: '/academy#courses', label: 'Courses' },
    { href: '/prompts', label: 'Prompt packs' },
    { href: '/academy#resources', label: 'Free tools' },
    { href: '/academy#about', label: 'About Myrie' },
    { href: '/store', label: 'Merch' },
  ];

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`} aria-label="Primary navigation">
      <div className="site-nav-inner shell">
        <a href="/" className="site-brand" aria-label="Myrie HQ — home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">M</span>
          <span className="brand-word">
            <span className="brand-myrie">Myrie</span><span className="brand-hq">HQ</span>
          </span>
        </a>

        <nav className="site-nav-links" aria-label="Primary">
          {items.map((item) => (
            <a key={item.href} href={item.href} className={item.className}>{item.label}</a>
          ))}
        </nav>

        <div className="site-nav-actions">
          {/* Phones hide the link row, so the Academy needs its own button in the bar. */}
          <a className="site-nav-shop" href="/academy" onClick={() => setMenuOpen(false)}>Academy</a>
          <LanguageToggle />
          <ThemeToggle />
          <a className="site-nav-cta" href="/academy#learning" onClick={() => setMenuOpen(false)}>
            <span>My learning</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>
          <button
            type="button"
            className="site-nav-burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`site-nav-drawer${menuOpen ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!menuOpen}>
        <nav className="site-nav-drawer-links" aria-label="Mobile navigation">
          {items.map((item) => (
            <a key={item.href} href={item.href} className={item.className} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <a className="site-nav-drawer-cta" href="/academy#learning" onClick={() => setMenuOpen(false)}>
          My learning →
        </a>
      </div>
    </header>
  );
}
