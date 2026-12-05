import { useState } from 'react';
import {
  ArrowUpRight,
  Atom,
  BrainCircuit,
  ChartLine,
  ChartPie,
  FolderGit2,
  Github,
  House,
  LayoutGrid,
  MailWarning,
  ShoppingCart,
  Star,
  UserCheck,
  Zap,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const PROJECT_ICONS = {
  'energy-demand-forecasting': { icon: Zap, tone: 'tone-amber' },
  'higgs-boson-classification': { icon: Atom, tone: 'tone-primary' },
  'ecommerce-rfm-segmentation': { icon: ShoppingCart, tone: 'tone-rose' },
  'ames-housing-prediction': { icon: House, tone: 'tone-teal' },
  'spambase-email-knn': { icon: MailWarning, tone: 'tone-primary' },
};

const CATEGORY_ICONS = {
  All: LayoutGrid,
  'Machine Learning': BrainCircuit,
  'Time Series & Statistics': ChartLine,
  'Data Analysis': ChartPie,
};

function ProjectLinks({ project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost !px-4 !py-2.5 !text-sm"
      >
        <Github className="h-4 w-4" />
        View Code
        <ArrowUpRight className="nudge-x h-4 w-4" />
      </a>
      {project.liveDemoUrl && (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !px-4 !py-2.5 !text-sm"
        >
          Live Demo
          <ArrowUpRight className="nudge-x h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function Metrics({ metrics, large = false }) {
  return (
    <dl className={`grid gap-2.5 ${large ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-1' : 'grid-cols-3'}`}>
      {metrics.map((m) => (
        <div
          key={m.label}
          className="rounded-xl border px-3 py-2.5"
          style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
        >
          <dt className="text-[0.68rem] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>
            {m.label}
          </dt>
          <dd className={`font-mono mt-0.5 font-semibold ${large ? 'text-2xl' : 'text-[0.95rem]'}`} style={{ color: large ? 'var(--teal)' : 'var(--text)' }}>
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Renders a clean, clickable project cover preview above the card content. */
function ProjectCover({ project, featured = false, eager = false }) {
  if (!project.coverImage) return null;
  const href = project.liveDemoUrl || project.githubUrl;
  const isFigure = project.coverVariant === 'figure';
  const actionLabel = project.liveDemoUrl
    ? `Open live Streamlit demo for ${project.title}`
    : `View ${project.title} repository on GitHub`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={actionLabel}
      className={`group/cover relative block overflow-hidden border-b focus-visible:!outline-offset-[-3px] ${
        featured ? '' : 'aspect-[16/10]'
      }`}
      style={{
        borderColor: 'var(--border)',
        background: isFigure ? 'var(--portrait-bg)' : 'var(--surface-2)',
      }}
    >
      <img
        src={project.coverImage}
        alt={project.coverAlt}
        width={project.coverWidth}
        height={project.coverHeight}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full transition-transform duration-500 group-hover/cover:scale-[1.02] ${
          isFigure
            ? 'h-auto max-h-[410px] object-contain p-3 sm:px-6 sm:py-5'
            : 'h-full object-cover object-top'
        }`}
        style={{ transitionTimingFunction: 'var(--ease)' }}
      />
    </a>
  );
}

function FeaturedCard({ project, eagerCover = false }) {
  const { icon: Icon, tone } = PROJECT_ICONS[project.id] ?? { icon: FolderGit2, tone: 'tone-primary' };
  return (
    <article className="card card-hover card-in overflow-hidden lg:col-span-2">
      <ProjectCover project={project} featured eager={eagerCover} />
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_260px] lg:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`icon-tile ${tone} !h-12 !w-12`}>
              <Icon className="h-6 w-6" />
            </span>
            <span className="chip !border-transparent" style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}>
              <Star className="h-3.5 w-3.5 fill-current" />
              Featured · Graduation Project
            </span>
            {project.supervision && (
              <span className="chip">
                <UserCheck className="h-3.5 w-3.5" />
                {project.supervision}
              </span>
            )}
          </div>

          <h3 className="mt-5 text-2xl font-extrabold sm:text-[1.75rem]">{project.title}</h3>
          <p className="font-mono mt-2 text-xs sm:text-[0.8rem]" style={{ color: 'var(--primary)' }}>
            {project.subtitle}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>Problem &amp; Scale</p>
              <p className="mt-1.5 text-[0.93rem] leading-relaxed" style={{ color: 'var(--text-2)' }}>{project.problemAndScale}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>Approach</p>
              <p className="mt-1.5 text-[0.93rem] leading-relaxed" style={{ color: 'var(--text-2)' }}>{project.methodology}</p>
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>

        <Metrics metrics={project.metrics} large />
      </div>
    </article>
  );
}

function ProjectCard({ project, index, eagerCover = false }) {
  const { icon: Icon, tone } = PROJECT_ICONS[project.id] ?? { icon: FolderGit2, tone: 'tone-primary' };
  return (
    <article className="card card-hover card-in flex flex-col overflow-hidden" style={{ '--d': index }}>
      <ProjectCover project={project} eager={eagerCover} />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <span className={`icon-tile ${tone}`}>
            <Icon className="h-5 w-5" />
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {project.categories.map((c) => (
              <span key={c} className="chip !py-1 !text-[0.7rem]">{c}</span>
            ))}
          </div>
        </div>

        <h3 className="mt-5 text-xl font-extrabold leading-snug">{project.title}</h3>
        <p className="font-mono mt-2 text-[0.72rem] leading-relaxed" style={{ color: 'var(--primary)' }}>
          {project.subtitle}
        </p>
        <p className="mt-4 text-[0.92rem] leading-relaxed" style={{ color: 'var(--text-2)' }}>
          {project.problemAndScale}
        </p>
        <p className="mt-3 text-[0.92rem] leading-relaxed" style={{ color: 'var(--text-3)' }}>
          {project.methodology}
        </p>

        <div className="mt-auto pt-6">
          <Metrics metrics={project.metrics} />
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <li key={s} className="chip !py-1 !text-[0.72rem]">{s}</li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');

  const visible = PROJECTS.filter((p) => filter === 'All' || p.categories.includes(filter));
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          icon={FolderGit2}
          eyebrow="Selected Work"
          title="Projects backed by"
          highlight="real metrics"
          description="End-to-end analytical and machine learning work, from data wrangling and feature engineering to tuned models and deployed dashboards."
        />

        <div className="reveal mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects" style={{ '--d': 2 }}>
          {PROJECT_CATEGORIES.map((c) => {
            const Icon = CATEGORY_ICONS[c] ?? LayoutGrid;
            const count = c === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(c)).length;
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300"
                style={{
                  background: active ? 'var(--primary)' : 'var(--surface)',
                  borderColor: active ? 'var(--primary)' : 'var(--border-strong)',
                  color: active ? 'var(--primary-ink)' : 'var(--text-2)',
                }}
              >
                <Icon className="h-4 w-4" />
                {c}
                <span
                  className="font-mono rounded-md px-1.5 text-xs"
                  style={{ background: active ? 'rgb(255 255 255 / 0.2)' : 'var(--surface-2)' }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div key={filter} className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {featured && <FeaturedCard project={featured} eagerCover={filter !== 'All'} />}
          {rest.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i + 1} eagerCover={filter !== 'All'} />
          ))}
        </div>
      </div>
    </section>
  );
}
