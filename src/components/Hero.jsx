import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Clock,
  Database,
  Download,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Target,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { useCounter } from '../hooks/useCounter';

const BASE = import.meta.env.BASE_URL;

const ROLES = ['Junior Data Analyst', 'Machine Learning', 'Time-Series Forecasting', 'Statistical Modeling'];

const STATS = [
  { icon: Target, tone: 'tone-teal', value: 0.83, decimals: 2, suffix: '%', label: 'MAPE on graduation forecast' },
  { icon: Database, tone: 'tone-primary', value: 121296, label: 'Hourly grid observations modeled' },
  { icon: FolderGit2, tone: 'tone-rose', value: PROJECTS.length, label: 'End-to-end ML & data projects' },
  { icon: Clock, tone: 'tone-amber', value: 120, suffix: 'h', label: 'NTI i-Lance ML training' },
];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <span key={i} className="word-in text-grad">
        {ROLES[i]}
      </span>
    </span>
  );
}

function Stat({ icon: Icon, tone, value, decimals = 0, suffix = '', label, d }) {
  const { ref, display } = useCounter(value, { decimals });
  return (
    <div className="card card-hover reveal flex items-center gap-4 p-5" style={{ '--d': d }}>
      <span className={`icon-tile ${tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p ref={ref} className="font-mono text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
          {display}
          <span style={{ color: 'var(--text-3)' }}>{suffix}</span>
        </p>
        <p className="text-xs leading-snug sm:text-[0.8rem]" style={{ color: 'var(--text-2)' }}>
          {label}
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-24">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-7">
            <div className="rise inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:text-[0.8rem]"
              style={{ '--d': 0, background: 'var(--surface)', borderColor: 'var(--border-strong)', color: 'var(--text-2)' }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="ping absolute inset-0 rounded-full" style={{ background: 'var(--teal)' }} />
                <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: 'var(--teal)' }} />
              </span>
              Available for Junior Data Analyst &amp; ML roles
            </div>

            <p className="rise mt-7 flex items-center gap-2 text-lg font-semibold sm:text-xl" style={{ '--d': 1, color: 'var(--text-2)' }}>
              <span className="h-px w-8" style={{ background: 'var(--rose)' }} />
              Hi, I&apos;m <span style={{ color: 'var(--text)' }}>{PROFILE.name}</span>
            </p>

            <h1
              className="rise mt-4 font-extrabold"
              style={{ '--d': 2, fontSize: 'clamp(2.4rem, 5.4vw, 4.4rem)', lineHeight: 1.04, letterSpacing: '-0.035em' }}
            >
              Statistical rigor turned into{' '}
              <span className="text-grad">deployed machine learning</span> systems.
            </h1>

            <p className="rise mt-5 text-lg font-semibold sm:text-xl" style={{ '--d': 3, color: 'var(--text-2)' }}>
              Focused on <RotatingRole />
            </p>

            <p className="rise mt-5 max-w-[60ch] text-base leading-relaxed sm:text-[1.05rem]" style={{ '--d': 4, color: 'var(--text-2)' }}>
              {PROFILE.heroValueProp}
            </p>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ '--d': 5 }}>
              <a href="#projects" className="btn btn-primary">
                Explore Projects
                <ArrowRight className="nudge-x h-4 w-4" />
              </a>
              <a href={PROFILE.cvPath} download={PROFILE.cvDownloadName} className="btn btn-ghost">
                <Download className="nudge-y h-4 w-4" />
                Download CV
              </a>
            </div>

            <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ '--d': 6 }}>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={PROFILE.emailHref} className="icon-btn" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
              <span className="ml-2 inline-flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-3)' }}>
                <MapPin className="h-4 w-4" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[430px]">
            <div className="pop-in relative">
              {/* offset backing block */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.5rem]"
                style={{ background: 'var(--rose)', opacity: 0.9 }}
              />

              <div className="relative aspect-square rounded-[1.5rem]">
                <div className="portrait-ring" aria-hidden="true" />
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]" style={{ background: 'var(--portrait-bg)' }}>
                  <img
                    src={`${BASE}portrait-560.webp`}
                    srcSet={`${BASE}portrait-560.webp 560w, ${BASE}portrait-960.webp 960w`}
                    sizes="(min-width: 1024px) 420px, 80vw"
                    width="560"
                    height="560"
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating chips */}
              <div className="float float-chip absolute -left-4 top-10 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-10">
                <span className="icon-tile tone-teal !h-9 !w-9 !rounded-xl">
                  <Activity className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-mono text-base font-semibold">0.83%</p>
                  <p className="text-[0.7rem]" style={{ color: 'var(--text-3)' }}>SARIMA MAPE</p>
                </div>
              </div>

              <div className="float float-delay float-chip absolute -right-3 bottom-12 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-8">
                <span className="icon-tile tone-rose !h-9 !w-9 !rounded-xl">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold">Alexandria Univ.</p>
                  <p className="text-[0.7rem]" style={{ color: 'var(--text-3)' }}>B.Sc. Statistics &amp; CS</p>
                </div>
              </div>

              <div className="float float-chip absolute -right-2 top-4 flex h-12 w-12 items-center justify-center rounded-2xl sm:-right-5" style={{ animationDelay: '-1.5s' }}>
                <BrainCircuit className="h-6 w-6" style={{ color: 'var(--primary)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} d={i} />
          ))}
        </div>

        <a
          href="#projects"
          className="mx-auto mt-14 hidden w-fit flex-col items-center gap-2 text-xs font-semibold lg:flex"
          style={{ color: 'var(--text-3)' }}
          aria-label="Scroll to projects"
        >
          <span className="flex h-10 w-6 justify-center rounded-full border-2 pt-2" style={{ borderColor: 'var(--border-strong)' }}>
            <ArrowDown className="scroll-cue h-3 w-3" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}
