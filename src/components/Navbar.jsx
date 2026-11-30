import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Download,
  FolderGit2,
  Layers,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#skills', label: 'Skills', icon: Layers },
  { href: '#experience', label: 'Journey', icon: Briefcase },
  { href: '#certifications', label: 'Certifications', icon: Award },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  // Scroll-spy
  useEffect(() => {
    const ids = ['top', ...NAV_LINKS.map((l) => l.href.slice(1))];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Progress bar is written straight to the DOM — no React re-render per frame
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      const isScrolled = window.scrollY > 12;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className="nav-shell mx-auto flex max-w-[1180px] items-center justify-between gap-3 rounded-2xl px-3 py-2.5 sm:px-4"
          data-scrolled={scrolled}
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold transition-transform duration-500 group-hover:scale-105"
              style={{ background: 'var(--primary)', color: 'var(--primary-ink)' }}
            >
              {PROFILE.monogram}
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-bold">{PROFILE.name}</span>
              <span className="block text-xs" style={{ color: 'var(--text-3)' }}>
                Data Analyst · ML
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link"
                aria-current={activeId === l.href.slice(1) ? 'location' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="btn btn-primary hidden !px-4 !py-2.5 !text-sm sm:inline-flex"
            >
              <Download className="nudge-y h-4 w-4" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="icon-btn !h-10 !w-10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="nav-shell toast-in mx-auto mt-2 flex max-w-[1180px] flex-col gap-1 rounded-2xl p-2 lg:hidden"
          >
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="nav-link flex items-center gap-3 !py-3"
                aria-current={activeId === href.slice(1) ? 'location' : undefined}
              >
                <Icon className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                {label}
              </a>
            ))}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="btn btn-primary mt-1 sm:hidden"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
