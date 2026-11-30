import { BookOpen, Briefcase, Calendar, CircleCheck, GraduationCap, MapPin, Route } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function TimelineSection() {
  return (
    <section id="experience" className="section cv-auto">
      <div className="container-x">
        <SectionHeading
          icon={Route}
          eyebrow="Journey"
          title="Experience &"
          highlight="education"
          description="Hands-on training and an academic foundation in statistics and computer science."
        />

        <div className="reveal relative" style={{ '--d': 0 }}>
          {/* rail */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-[1.35rem] w-px sm:left-[1.6rem]" style={{ background: 'var(--border-strong)' }} />
          <div aria-hidden="true" className="timeline-line absolute top-2 bottom-2 left-[1.35rem] w-px sm:left-[1.6rem]" style={{ background: 'var(--primary)' }} />

          <ol className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, i) => {
              const isEdu = entry.kind === 'Education';
              const Icon = isEdu ? GraduationCap : Briefcase;
              return (
                <li key={entry.id} className="reveal relative pl-16 sm:pl-20" style={{ '--d': i + 1 }}>
                  <span
                    className={`icon-tile ${isEdu ? 'tone-rose' : 'tone-primary'} absolute top-0 left-0 !h-11 !w-11 sm:!h-[3.2rem] sm:!w-[3.2rem]`}
                    style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <article className="card card-hover p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`chip !border-transparent ${isEdu ? 'tone-rose' : 'tone-primary'}`}>{entry.kind}</span>
                      <span className="chip">
                        <Calendar className="h-3.5 w-3.5" />
                        {entry.period}
                      </span>
                      <span className="chip">
                        <MapPin className="h-3.5 w-3.5" />
                        {entry.location}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold">{entry.role}</h3>
                    <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--primary)' }}>
                      {entry.organization}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[0.93rem] leading-relaxed" style={{ color: 'var(--text-2)' }}>
                          <CircleCheck className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--teal)' }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {entry.coursework && (
                      <div className="mt-5">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>
                          <BookOpen className="h-3.5 w-3.5" />
                          Relevant coursework
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-2">
                          {entry.coursework.map((c) => (
                            <li key={c} className="chip">{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!entry.coursework && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {entry.tags.map((t) => (
                          <li key={t} className="chip !text-[0.72rem]">{t}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
