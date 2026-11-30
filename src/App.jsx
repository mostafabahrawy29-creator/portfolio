import { useEffect, useRef, useState, useCallback } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { Toast } from './components/Toast';
import { PROFILE } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

/**
 * Root Portfolio Application
 * Coordinates theme state, visibility-aware ambient motion, email clipboard
 * feedback, and semantic page landmarks.
 */
export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [toast, setToast] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  // Mouse spotlight — update --mouse-x/--mouse-y CSS vars on :root
  const handleMouseMove = useCallback((e) => {
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
  }, []);

  const showToast = (message, variant = 'success') => {
    setToast({ message, variant });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  };

  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.setAttribute(
        'data-page-hidden',
        document.hidden ? 'true' : 'false'
      );
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      document.removeEventListener('mousemove', handleMouseMove);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [handleMouseMove]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = PROFILE.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.email} to clipboard`, 'success');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      showToast(`Email: ${PROFILE.email}`, 'info');
    }
  };

  const handlePendingDemo = (projectTitle) => {
    showToast(
      `Live demo URL for "${projectTitle}" is pending — add liveDemoUrl in src/data/portfolioData.js.`,
      'info'
    );
  };

  return (
    <div className="relative isolate min-h-screen flex flex-col">
      {/* Mouse Spotlight Overlay */}
      <div id="mouse-spotlight" aria-hidden="true" />

      {/* Ambient Floating Blobs Backdrop — Tuned for Light & Dark Modes */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="blob blob-1" style={{ top: '-12%', left: '-8%' }} />
        <div className="blob blob-2" style={{ top: '14%', right: '-8%' }} />
        <div className="blob blob-3" style={{ top: '54%', left: '12%' }} />
        <div className="blob blob-4" style={{ bottom: '-12%', right: '8%' }} />
      </div>

      {/* Skip Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--accent-primary-ink)',
        }}
      >
        Skip to main content
      </a>

      {/* Section: Sticky Navigation */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      {/* Section: Main Portfolio Content */}
      <main id="main-content" className="flex-1">
        <Hero />
        <ProjectsSection onPendingDemo={handlePendingDemo} />
        <SkillsSection />
        <TimelineSection />
        <CertificationsSection />
        <ContactSection emailCopied={emailCopied} onCopyEmail={handleCopyEmail} />
      </main>

      {/* Section: Footer */}
      <footer
        className="border-t py-8 text-sm"
        style={{
          borderColor: 'var(--border-subtle)',
          color: 'var(--ink-muted)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            <span className="font-display font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {PROFILE.name}
            </span>{' '}
            · {PROFILE.role} · {PROFILE.location}
          </p>
          <a
            href="#top"
            className="font-mono-metric text-xs font-medium hover:underline"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
