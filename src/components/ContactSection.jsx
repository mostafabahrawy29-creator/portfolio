import { Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { useTilt } from '../hooks/useTilt';

/**
 * Contact Section — Direct Message form (mailto:) + contact metadata panel.
 */
export function ContactSection({ emailCopied, onCopyEmail }) {
  const sectionRef = useReveal();
  const { ref: formRef, handleMouseMove: formTilt, handleMouseLeave: formReset } = useTilt({ max: 8, scale: 1.01 });
  const { ref: infoRef, handleMouseMove: infoTilt, handleMouseLeave: infoReset } = useTilt({ max: 8, scale: 1.01 });

  const [fields, setFields] = useState({
    name: '',
    email: '',
    subject: 'Full-time role / Freelance project',
    message: '',
  });

  const handleChange = (e) =>
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSend = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = fields;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto =
      `mailto:${PROFILE.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-reveal="visible"
      className="border-t py-16 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 reveal-item" style={{ '--reveal-i': 0 }}>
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
            Open to Junior Data Analyst, Statistical Modeling, and Machine Learning opportunities.
            Compose an inquiry below — submitting opens your mail client pre-addressed to{' '}
            <span className="font-mono-metric" style={{ color: 'var(--accent-primary)' }}>
              {PROFILE.email}
            </span>
            .
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* ── Direct Message Form ── */}
          <div
            ref={formRef}
            onMouseMove={formTilt}
            onMouseLeave={formReset}
            className="surface-panel tilt-card rounded-2xl p-6 sm:p-8 lg:col-span-7 reveal-item"
            style={{ '--reveal-i': 1 }}
          >
            {/* Form header */}
            <p
              className="font-mono-metric mb-1 text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--accent-primary)' }}
            >
              Direct Message
            </p>

            <form onSubmit={handleSend} noValidate>
              {/* Name + Email row */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    Name <span style={{ color: 'var(--accent-primary)' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={fields.name}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    Email <span style={{ color: 'var(--accent-primary)' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={handleChange}
                    className="contact-input"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mt-4 flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-xs font-semibold"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Full-time role / Freelance project"
                  value={fields.subject}
                  onChange={handleChange}
                  className="contact-input"
                />
              </div>

              {/* Message */}
              <div className="mt-4 flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Message <span style={{ color: 'var(--accent-primary)' }}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share a brief overview of the role, project, or question..."
                  value={fields.message}
                  onChange={handleChange}
                  className="contact-input"
                />
              </div>

              {/* Submit */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                {/* Quick-copy fallback */}
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer"
                >
                  {emailCopied ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{emailCopied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* ── Structured Contact Details ── */}
          <div
            ref={infoRef}
            onMouseMove={infoTilt}
            onMouseLeave={infoReset}
            className="tilt-card flex flex-col justify-between gap-6 lg:col-span-5 reveal-item"
            style={{ '--reveal-i': 2 }}
          >
            <div
              className="surface-panel rounded-2xl p-5 sm:p-6"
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

            {/* Download CV */}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
