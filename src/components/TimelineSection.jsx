import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

/**
 * Experience & Education Timeline — Chronological record of practical training
 * and academic foundation with relevant statistical & computer science coursework.
 */
export function TimelineSection() {
  const sectionRef = useReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-reveal="visible"
      className="border-t pt-18 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2
            className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl"
            style={{ color: 'var(--ink-primary)' }}
          >
            Experience &amp; Education
          </h2>
          <p
            className="mt-3 max-w-[62ch] text-base leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Hands-on machine learning and data analysis training anchored by formal undergraduate study in Statistics and Computer Science.
          </p>
        </div>

        <ol className="relative mt-10 space-y-6">
          {TIMELINE_ENTRIES.map((entry, index) => {
            const isEducation = entry.kind === 'Education';
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <TiltCard
                key={entry.id}
                className="surface-panel reveal-item rounded-2xl p-6 sm:p-7"
                style={{ '--reveal-i': index }}
              >
                <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-lg border"
                        style={{
                          backgroundColor: isEducation
                            ? 'var(--accent-verify-soft)'
                            : 'var(--accent-primary-soft)',
                          borderColor: 'var(--border-subtle)',
                          color: isEducation ? 'var(--accent-verify)' : 'var(--accent-primary)',
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className="font-display text-xs font-bold uppercase tracking-wider"
                        style={{
                          color: isEducation ? 'var(--accent-verify)' : 'var(--accent-primary)',
                        }}
                      >
                        {entry.kind}
                      </span>
                    </div>

                    <time
                      className="font-mono-metric mt-3.5 block text-sm font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {entry.period}
                    </time>

                    <p
                      className="mt-1 inline-flex items-center gap-1.5 text-xs"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </p>
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-8">
                    <h3
                      className="font-display text-xl font-bold tracking-tight sm:text-2xl"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {entry.organization}
                    </h3>
                    <p
                      className="mt-1 text-base font-semibold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {entry.role}
                    </p>

                    <ul className="mt-4 max-w-[65ch] space-y-2.5">
                      {entry.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed sm:text-[15px]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Relevant Coursework Tags (for B.Sc. entry) */}
                    {entry.coursework && (
                      <div className="mt-5">
                        <p
                          className="font-display text-xs font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          Relevant Coursework
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-2">
                          {entry.coursework.map((course) => (
                            <li
                              key={course}
                              className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
                            >
                              {course}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technical / Training Scope Tags */}
                    {entry.tags && !entry.coursework && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key methods and tools">
                        {entry.tags.map((tag) => (
                          <li
                            key={tag}
                            className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
