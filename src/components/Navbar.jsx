import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience & Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Sticky top navigation rail with monogram mark, scroll-spy section links,
 * GPU-composited reading progress hairline, Dark/Light theme switcher, and Download CV CTA.
 */
export function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId = null;
    const updateProgress = () => {
      frameId = null;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram & Name */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-left no-underline"
          aria-label="Mostafa Tarek — Back to top"
        >
          <span
            className="font-display flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-bold tracking-tight transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-primary)',
            }}
          >
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className="font-display text-base font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              {PROFILE.name}
            </span>
            <span
              className="font-body hidden text-[11px] font-medium sm:block"
              style={{ color: 'var(--ink-muted)' }}
            >
              Data Analyst · Machine Learning
            </span>
          </span>
        </a>

        {/* Desktop Smooth-Scroll Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors"
                style={{
                  color: isActive ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                  backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Theme Toggle + Download CV + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="btn-secondary flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvDownloadName}
            className="btn-primary hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-secondary flex h-10 w-10 items-center justify-center rounded-lg lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* GPU-composited Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] overflow-hidden"
      >
        <div
          className="h-full w-full origin-left transition-transform duration-100 ease-out"
          style={{
            backgroundColor: 'var(--accent-primary)',
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                  style={{
                    color: isActive ? 'var(--accent-primary)' : 'var(--ink-primary)',
                    backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              onClick={handleNavClick}
              className="btn-primary mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
