import { Code2, DatabaseZap, LineChart, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

const GROUP_ICONS = {
  languages: Code2,
  'ml-statistics': LineChart,
  'data-bi': DatabaseZap,
  tools: Wrench,
};

/**
 * Technical Skills Section — Four categorized skill cards mapped verbatim from CV.
 */
export function SkillsSection() {
  const sectionRef = useReveal();

  return (
    <section
      id="skills"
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
            Technical Stack &amp; Methods
          </h2>
          <p
            className="mt-3 max-w-[60ch] text-base leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Languages, statistical modeling libraries, business intelligence tools, and engineering environments applied across coursework and training.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <TiltCard
                key={group.id}
                className="surface-panel reveal-item flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                style={{ '--reveal-i': index }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: 'var(--accent-primary-soft)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3
                        className="font-display text-xl font-bold tracking-tight"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {group.title}
                      </h3>
                    </div>

                    <span
                      className="font-mono-metric text-xs font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {group.items.length} tools
                    </span>
                  </div>

                  <p
                    className="mt-3 max-w-[54ch] text-sm leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="tech-tag rounded-lg px-3 py-1.5 text-xs font-medium sm:text-[13px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
