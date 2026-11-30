import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Github, Heart, Linkedin, Mail } from 'lucide-react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { TimelineSection } from './components/TimelineSection';
import { Toast } from './components/Toast';
import { PROFILE } from './data/portfolioData';
import { useRevealAll } from './hooks/useReveal';

export default function App() {
  const [toast, setToast] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const timers = useRef({});

  useRevealAll();

  useEffect(() => {
    const sync = () =>
      document.documentElement.setAttribute('data-page-hidden', document.hidden ? 'true' : 'false');
    sync();
    document.addEventListener('visibilitychange', sync);
    const t = timers.current;
    return () => {
      document.removeEventListener('visibilitychange', sync);
      clearTimeout(t.toast);
      clearTimeout(t.copy);
    };
  }, []);

  const showToast = (message, variant = 'success') => {
    setToast({ message, variant });
    clearTimeout(timers.current.toast);
    timers.current.toast = setTimeout(() => setToast(null), 3200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.email}`, 'success');
      clearTimeout(timers.current.copy);
      timers.current.copy = setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      showToast(`Email: ${PROFILE.email}`, 'info');
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="page-bg" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{ background: 'var(--primary)', color: 'var(--primary-ink)' }}
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <TechMarquee />
        <ProjectsSection />
        <SkillsSection />
        <TimelineSection />
        <CertificationsSection />
        <ContactSection emailCopied={emailCopied} onCopyEmail={handleCopyEmail} />
      </main>

      <footer className="border-t py-10" style={{ borderColor: 'var(--border)' }}>
        <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold" style={{ background: 'var(--primary)', color: 'var(--primary-ink)' }}>
              {PROFILE.monogram}
            </span>
            <div className="text-sm leading-tight">
              <p className="font-bold">{PROFILE.name}</p>
              <p style={{ color: 'var(--text-3)' }}>
                © {new Date().getFullYear()} · Built with <Heart className="inline h-3.5 w-3.5 fill-current" style={{ color: 'var(--rose)' }} /> in {PROFILE.location}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-btn !h-10 !w-10" aria-label="GitHub">
              <Github className="h-4 w-4" />
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="icon-btn !h-10 !w-10" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={PROFILE.emailHref} className="icon-btn !h-10 !w-10" aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
            <a href="#top" className="icon-btn !h-10 !w-10" aria-label="Back to top">
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
