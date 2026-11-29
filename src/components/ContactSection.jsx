import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

/**
 * Contact Section & Page Close — Direct email copy with toast confirmation,
 * phone/location metadata, GitHub & LinkedIn links, and CV download.
 */
export function ContactSection({ emailCopied, onCopyEmail }) {
  const sectionRef = useReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-reveal="visible"
      className="border-t py-16 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="surface-panel rounded-2xl p-6 sm:p-10 lg:p-12"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Prompt & Primary Actions */}
            <div className="lg:col-span-7">
              <h2
                className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl"
                style={{ color: 'var(--ink-primary)' }}
              >
                Let&apos;s connect on data &amp; ML work
              </h2>
              <p
                className="mt-3 max-w-[58ch] text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--ink-secondary)' }}
              >
                Open to Junior Data Analyst, Statistical Modeling, and Machine Learning opportunities. Reach out directly by email, phone, or LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer sm:text-base"
                >
                  {emailCopied ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{emailCopied ? 'Email Copied' : 'Copy Email'}</span>
                </button>

                <a
                  href={PROFILE.emailHref}
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:text-base"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvDownloadName}
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold sm:text-base"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right Structured Contact Details */}
            <div
              className="rounded-xl border p-5 sm:p-6 lg:col-span-5"
              style={{
                backgroundColor: 'var(--metric-bg)',
                borderColor: 'var(--metric-border)',
              }}
            >
              <dl className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Email
                    </dt>
                    <dd className="font-mono-metric mt-0.5 text-sm font-semibold break-all" style={{ color: 'var(--ink-primary)' }}>
                      {PROFILE.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold">
                      <a
                        href={PROFILE.phoneHref}
                        className="font-mono-metric hover:underline"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {PROFILE.location}
                    </dd>
                  </div>
                </div>
              </dl>

              <div
                className="mt-5 flex items-center gap-3 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
