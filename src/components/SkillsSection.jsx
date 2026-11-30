import { BrainCircuit, ChartColumn, CodeXml, Layers, Wrench } from 'lucide-react';
import { SKILL_GROUPS, SPOKEN_LANGUAGES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const GROUP_STYLE = {
  languages: { icon: CodeXml, tone: 'tone-primary' },
  'ml-statistics': { icon: BrainCircuit, tone: 'tone-rose' },
  'data-bi': { icon: ChartColumn, tone: 'tone-teal' },
  tools: { icon: Wrench, tone: 'tone-amber' },
};

export function SkillsSection() {
  return (
    <section id="skills" className="section section-alt cv-auto">
      <div className="container-x">
        <SectionHeading
          icon={Layers}
          eyebrow="Toolkit"
          title="Skills &"
          highlight="technologies"
          description="The languages, libraries, and tools I use to go from raw data to calibrated, explainable models."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((g, i) => {
            const { icon: Icon, tone } = GROUP_STYLE[g.id] ?? { icon: Layers, tone: 'tone-primary' };
            return (
              <article key={g.id} className="card card-hover reveal p-6 sm:p-7" style={{ '--d': i }}>
                <div className="flex items-center gap-4">
                  <span className={`icon-tile ${tone} !h-12 !w-12`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{g.title}</h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>
                      {g.items.length} tools
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[0.92rem] leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  {g.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-5 card flex flex-wrap items-center gap-x-8 gap-y-3 p-5 sm:px-7" style={{ '--d': 2 }}>
          <span className="text-sm font-bold" style={{ color: 'var(--text-3)' }}>Spoken languages</span>
          {SPOKEN_LANGUAGES.map((l) => (
            <span key={l.language} className="inline-flex items-center gap-2 text-sm font-semibold">
              {l.language}
              <span className="chip !py-0.5 !text-[0.72rem]">{l.proficiency}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
