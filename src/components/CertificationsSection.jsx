import { Award, CheckCircle2, Globe } from 'lucide-react';
import { CERTIFICATIONS, SPOKEN_LANGUAGES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

/**
 * Certifications & Languages Section — DataCamp, 365 Data Science, and Language proficiencies.
 */
export function CertificationsSection() {
  const sectionRef = useReveal();

  return (
    <section
      id="certifications"
      ref={sectionRef}
      data-reveal="visible"
      className="border-t pt-16 pb-16 sm:pt-18 sm:pb-20 lg:pt-20 lg:pb-20"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2
            className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Certifications &amp; Languages
          </h2>
          <p
            className="mt-3 max-w-[60ch] text-base leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Continuous coursework across Python, SQL, time-series analysis, and mathematical foundations alongside bilingual communication.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Certification Providers */}
          {CERTIFICATIONS.map((cert, index) => (
            <TiltCard
              key={cert.provider}
              className="surface-panel reveal-item rounded-2xl p-6 sm:p-7 lg:col-span-4"
              style={{ '--reveal-i': index }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    className="font-display text-xl font-bold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {cert.provider}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {cert.scope}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {cert.credentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-verify)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          ))}

          {/* Languages Card */}
          <TiltCard
            className="surface-panel reveal-item flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-4"
            style={{ '--reveal-i': CERTIFICATIONS.length }}
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: 'var(--accent-verify-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-verify)',
                  }}
                >
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    className="font-display text-xl font-bold tracking-tight"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Languages
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    Working communication proficiencies
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3">
                {SPOKEN_LANGUAGES.map((item) => (
                  <div
                    key={item.language}
                    className="metric-badge flex items-center justify-between rounded-xl px-4 py-3"
                  >
                    <dt
                      className="font-body text-sm font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {item.language}
                    </dt>
                    <dd
                      className="font-body text-xs font-semibold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {item.proficiency}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Technical documentation, statistical reporting, and collaborative data workflows in Arabic and English.
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
