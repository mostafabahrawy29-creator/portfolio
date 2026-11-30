import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const STYLES = [
  { icon: Trophy, tone: 'tone-teal' },
  { icon: GraduationCap, tone: 'tone-rose' },
];

export function CertificationsSection() {
  const total = CERTIFICATIONS.reduce((n, c) => n + c.credentials.length, 0);
  return (
    <section id="certifications" className="section section-alt cv-auto">
      <div className="container-x">
        <SectionHeading
          icon={Award}
          eyebrow="Credentials"
          title="Certifications &"
          highlight="continuous learning"
          description={`${total} verified certificates across programming, time series, mathematics, and AI.`}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((c, i) => {
            const { icon: Icon, tone } = STYLES[i % STYLES.length];
            return (
              <article key={c.provider} className="card card-hover reveal p-6 sm:p-7" style={{ '--d': i }}>
                <div className="flex items-center gap-4">
                  <span className={`icon-tile ${tone} !h-12 !w-12`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold">{c.provider}</h3>
                    <p className="text-sm" style={{ color: 'var(--text-3)' }}>{c.scope}</p>
                  </div>
                  <span className="font-mono ml-auto text-3xl font-semibold" style={{ color: 'var(--text-3)' }}>
                    {String(c.credentials.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {c.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-center gap-3 rounded-xl border px-4 py-3 text-[0.93rem] font-semibold transition-colors duration-200 hover:border-[var(--primary)]"
                      style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
                    >
                      <BadgeCheck className="h-[18px] w-[18px] shrink-0" style={{ color: 'var(--teal)' }} />
                      {cred}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
