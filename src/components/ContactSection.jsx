import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const CONTACTS = [
  { icon: Mail, tone: 'tone-primary', label: 'Email', value: PROFILE.email, href: PROFILE.emailHref },
  { icon: Phone, tone: 'tone-teal', label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref },
  { icon: Linkedin, tone: 'tone-primary', label: 'LinkedIn', value: 'Mostafa Tarek', href: PROFILE.linkedinUrl, external: true },
  { icon: Github, tone: 'tone-rose', label: 'GitHub', value: 'mostafabahrawy29-creator', href: PROFILE.githubUrl, external: true },
];

export function ContactSection({ emailCopied, onCopyEmail }) {
  return (
    <section id="contact" className="section cv-auto">
      <div className="container-x">
        <SectionHeading
          icon={MessageSquare}
          eyebrow="Contact"
          title="Let's build something"
          highlight="data-driven"
          description="Open to Junior Data Analyst, Statistical Modeling, and Machine Learning opportunities. Reach out through any of the channels below."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact channels */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CONTACTS.map(({ icon: Icon, tone, label, value, href, external }, i) => (
              <li key={label} className="reveal" style={{ '--d': i }}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className={`icon-tile ${tone} !h-12 !w-12`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--text-3)' }}
                    />
                  </div>
                  <span className="mt-5 block text-sm font-semibold" style={{ color: 'var(--text-3)' }}>
                    {label}
                  </span>
                  <span className="mt-0.5 block truncate text-base font-bold">{value}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Call to action */}
          <div
            className="reveal flex flex-col justify-between rounded-[var(--radius)] p-7 sm:p-8 lg:col-span-5"
            style={{ '--d': 2, background: 'var(--primary)', color: 'var(--primary-ink)' }}
          >
            <div>
              <p className="text-2xl font-extrabold leading-tight">Have a role or project in mind?</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed opacity-80">
                The fastest way to reach me is by email, or grab my CV below.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm opacity-80">
                <MapPin className="h-4 w-4" />
                {PROFILE.location}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <a
                  href={PROFILE.emailHref}
                  className="btn flex-1 bg-white !text-[var(--primary)] hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn flex-1 border border-white/30 hover:-translate-y-0.5 hover:border-white/60"
                >
                  {emailCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {emailCopied ? 'Copied!' : 'Copy email'}
                </button>
              </div>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="btn border border-white/30 hover:-translate-y-0.5 hover:border-white/60"
              >
                <Download className="nudge-y h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
