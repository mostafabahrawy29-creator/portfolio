import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SPECIMEN_POINTS = [
  { id: 't6', horizon: 't+6h', x: 94, y: 56, label: 'Diurnal Morning Ramp', metric: 'SARIMA Seasonal AR(1)' },
  { id: 't12', horizon: 't+12h', x: 186, y: 74, label: 'Midday Load Inflection', metric: 'Holt-Winters Baseline' },
  { id: 't24', horizon: 't+24h', x: 282, y: 38, label: 'Evening Peak Calibration', metric: '0.83% MAPE · 178.38 MW RMSE' },
  { id: 't36', horizon: 't+36h', x: 344, y: 46, label: 'Short-Term Horizon', metric: '121,296 PJM Hourly Obs.' },
];

/**
 * Hero Section — Asymmetric 12-column Quantitative Research Opening.
 * Left 7 columns lead with Mostafa Tarek's identity, commanding display thesis,
 * concise value proposition, CTAs, and direct recruiter links.
 * Right 5 columns anchor a high-contrast Research Specimen Plate with interactive
 * forecast crosshair inspection and factual CV milestones.
 */
export function Hero() {
  const [specimenMode, setSpecimenMode] = useState('forecast');
  const [activePointId, setActivePointId] = useState('t24');

  const activePoint =
    SPECIMEN_POINTS.find((point) => point.id === activePointId) ?? SPECIMEN_POINTS[2];

  return (
    <section id="top" className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Narrative & Primary Actions */}
          <div className="lg:col-span-7">
            {/* Availability Status Badge */}
            <div className="hero-enter flex flex-wrap items-center gap-3" style={{ animationDelay: '0ms' }}>
              <div
                className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
                  <span
                    className="availability-pulse absolute inline-flex h-full w-full rounded-full"
                    style={{ backgroundColor: 'var(--accent-verify)' }}
                  />
                  <span
                    className="relative inline-flex h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent-verify)' }}
                  />
                </span>
                <span>{PROFILE.availability}</span>
              </div>
            </div>

            {/* Portrait & Identity Lockup */}
            <div
              className="hero-enter mt-6 flex items-center gap-4 sm:gap-5"
              style={{ animationDelay: '70ms' }}
            >
              <div className="relative h-[72px] w-[72px] shrink-0 sm:h-[84px] sm:w-[84px]">
                <div
                  className="avatar-ring relative h-full w-full overflow-hidden rounded-full p-[2.5px]"
                  style={{
                    backgroundColor: 'var(--bg-surface-solid)',
                    border: '2px solid var(--accent-primary)',
                  }}
                >
                  <img
                    src="/avatar.jpg"
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    className="h-full w-full rounded-full object-cover object-[50%_14%]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[2.5px] rounded-full"
                    style={{ boxShadow: 'var(--avatar-vignette)' }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-0.5 bottom-0.5 h-3.5 w-3.5 rounded-full"
                  style={{
                    backgroundColor: 'var(--accent-verify)',
                    border: '2.5px solid var(--bg-canvas)',
                  }}
                />
              </div>

              <div>
                <p
                  className="font-display text-lg font-bold tracking-tight sm:text-xl"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {PROFILE.name}
                </p>
                <p
                  className="font-display text-sm font-semibold tracking-tight sm:text-base"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {PROFILE.role}
                </p>
              </div>
            </div>

            {/* Commanding Display Headline */}
            <h1
              className="hero-enter font-display mt-5 font-bold tracking-[-0.032em]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.35rem)',
                lineHeight: 1.04,
                color: 'var(--ink-primary)',
                animationDelay: '130ms',
              }}
            >
              {PROFILE.heroHeadline}
            </h1>

            {/* Two-Sentence Quantitative Value Proposition */}
            <p
              className="hero-enter mt-5 max-w-[63ch] text-base leading-[1.65] sm:text-lg"
              style={{
                color: 'var(--ink-secondary)',
                animationDelay: '190ms',
              }}
            >
              {PROFILE.heroValueProp}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5.5 py-3 text-sm font-semibold sm:text-base"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvDownloadName}
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5.5 py-3 text-sm font-semibold sm:text-base"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Direct Recruiter Links */}
            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6 text-sm"
              style={{
                borderColor: 'var(--border-subtle)',
                animationDelay: '280ms',
              }}
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:underline"
                style={{ color: 'var(--ink-primary)' }}
              >
                <Github className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:underline"
                style={{ color: 'var(--ink-primary)' }}
              >
                <Linkedin className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:underline"
                style={{ color: 'var(--ink-primary)' }}
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <span
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--ink-muted)' }}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column: High-Contrast Quantitative Specimen Plate */}
          <aside
            aria-label="Verified quantitative portfolio highlights"
            className="hero-enter rounded-2xl border p-5 backdrop-blur-md sm:p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--specimen-bg)',
              borderColor: 'var(--specimen-border)',
              color: 'var(--specimen-ink)',
              boxShadow: 'var(--shadow-specimen)',
              animationDelay: '160ms',
            }}
          >
            {/* Specimen Header & Interactive View Toggle */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
              style={{ borderColor: 'var(--specimen-border)' }}
            >
              <div>
                <h2
                  className="font-display text-base font-bold tracking-tight"
                  style={{ color: 'var(--specimen-ink)' }}
                >
                  Quantitative Specimen
                </h2>
                <p className="text-xs" style={{ color: 'var(--specimen-muted)' }}>
                  Alexandria Univ. · NTI i-Lance Track
                </p>
              </div>

              <div
                className="inline-flex rounded-lg border p-0.5 text-xs"
                style={{
                  backgroundColor: 'var(--specimen-surface)',
                  borderColor: 'var(--specimen-border)',
                }}
                role="group"
                aria-label="Specimen view selector"
              >
                <button
                  type="button"
                  onClick={() => setSpecimenMode('forecast')}
                  aria-pressed={specimenMode === 'forecast'}
                  className="rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      specimenMode === 'forecast' ? 'var(--specimen-accent)' : 'transparent',
                    color:
                      specimenMode === 'forecast'
                        ? 'oklch(16% 0.016 252)'
                        : 'var(--specimen-secondary)',
                  }}
                >
                  Forecast
                </button>
                <button
                  type="button"
                  onClick={() => setSpecimenMode('record')}
                  aria-pressed={specimenMode === 'record'}
                  className="rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      specimenMode === 'record' ? 'var(--specimen-accent)' : 'transparent',
                    color:
                      specimenMode === 'record'
                        ? 'oklch(16% 0.016 252)'
                        : 'var(--specimen-secondary)',
                  }}
                >
                  Record
                </button>
              </div>
            </div>

            {specimenMode === 'forecast' ? (
              <div className="mt-4">
                {/* Flagship Benchmark Readout Strip */}
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-xl border px-3.5 py-3"
                    style={{
                      backgroundColor: 'var(--specimen-surface)',
                      borderColor: 'var(--specimen-border)',
                    }}
                  >
                    <p className="text-[11px] font-medium" style={{ color: 'var(--specimen-muted)' }}>
                      SARIMA Test MAPE
                    </p>
                    <p
                      className="font-mono-metric mt-1 text-2xl font-semibold tracking-tight"
                      style={{ color: 'var(--specimen-verify)' }}
                    >
                      0.83%
                    </p>
                  </div>
                  <div
                    className="rounded-xl border px-3.5 py-3"
                    style={{
                      backgroundColor: 'var(--specimen-surface)',
                      borderColor: 'var(--specimen-border)',
                    }}
                  >
                    <p className="text-[11px] font-medium" style={{ color: 'var(--specimen-muted)' }}>
                      Horizon RMSE
                    </p>
                    <p
                      className="font-mono-metric mt-1 text-2xl font-semibold tracking-tight"
                      style={{ color: 'var(--specimen-ink)' }}
                    >
                      178.38 MW
                    </p>
                  </div>
                </div>

                {/* Interactive Geometric Horizon Calibration Diagram */}
                <div
                  className="mt-3.5 rounded-xl border p-3.5"
                  style={{
                    backgroundColor: 'var(--specimen-surface)',
                    borderColor: 'var(--specimen-border)',
                  }}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className="font-body text-xs font-medium"
                      style={{ color: 'var(--specimen-secondary)' }}
                    >
                      PJM Schematic ·{' '}
                      <span className="font-mono-metric">{activePoint.horizon}</span>
                    </span>
                    <span
                      className="font-body text-xs font-semibold"
                      style={{ color: 'var(--specimen-accent)' }}
                    >
                      {activePoint.label}
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 360 120"
                    className="h-28 w-full"
                    role="img"
                    aria-label="Schematic representation of PJM electricity demand forecast calibration achieving 0.83 percent MAPE and 178.38 MW RMSE across 121,296 hourly observations"
                  >
                    {/* Coordinate Grid Rules */}
                    <line x1="12" y1="24" x2="348" y2="24" stroke="var(--specimen-border)" strokeWidth="1" strokeDasharray="3 4" />
                    <line x1="12" y1="56" x2="348" y2="56" stroke="var(--specimen-border)" strokeWidth="1" strokeDasharray="3 4" />
                    <line x1="12" y1="88" x2="348" y2="88" stroke="var(--specimen-border)" strokeWidth="1" />

                    {/* Active Vertical Calibration Crosshair */}
                    <line
                      x1={activePoint.x}
                      y1="14"
                      x2={activePoint.x}
                      y2="104"
                      stroke="var(--specimen-verify)"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                      style={{ transition: 'all 220ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />

                    {/* Confidence Envelope */}
                    <path
                      d="M 16 74 C 52 68, 72 48, 94 48 C 132 48, 152 66, 186 66 C 224 66, 250 30, 282 30 C 308 30, 326 38, 344 38 L 344 58 C 326 58, 308 50, 282 50 C 250 50, 224 84, 186 84 C 152 84, 132 66, 94 66 C 72 66, 52 84, 16 90 Z"
                      fill="var(--specimen-accent-soft)"
                    />

                    {/* Baseline Observed Path */}
                    <path
                      d="M 16 83 C 52 77, 72 58, 94 58 C 132 58, 152 76, 186 76 C 224 76, 250 41, 282 41 C 308 41, 326 48, 344 48"
                      fill="none"
                      stroke="var(--specimen-muted)"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    {/* Calibrated SARIMA Trajectory with Draw Entrance */}
                    <path
                      d="M 16 82 C 52 76, 72 56, 94 56 C 132 56, 152 74, 186 74 C 224 74, 250 38, 282 38 C 308 38, 326 46, 344 46"
                      fill="none"
                      stroke="var(--specimen-accent)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="specimen-curve-draw"
                    />

                    {/* Interactive Checkpoint Nodes */}
                    {SPECIMEN_POINTS.map((point) => {
                      const isSelected = point.id === activePoint.id;
                      return (
                        <g
                          key={point.id}
                          tabIndex={0}
                          role="button"
                          aria-label={`Inspect ${point.label}: ${point.metric}`}
                          onClick={() => setActivePointId(point.id)}
                          onMouseEnter={() => setActivePointId(point.id)}
                          onFocus={() => setActivePointId(point.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActivePointId(point.id);
                            }
                          }}
                          className="cursor-pointer focus:outline-none"
                        >
                          <circle cx={point.x} cy={point.y} r="13" fill="transparent" />
                          {isSelected && (
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r="7.5"
                              fill="var(--specimen-verify-soft)"
                              stroke="var(--specimen-verify)"
                              strokeWidth="1"
                            />
                          )}
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r={isSelected ? 4.2 : 3.2}
                            fill={isSelected ? 'var(--specimen-verify)' : 'var(--specimen-bg)'}
                            stroke={isSelected ? 'var(--specimen-verify)' : 'var(--specimen-accent)'}
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Interactive Horizon Selector Pills */}
                  <div className="mt-2 flex items-center justify-between gap-2 border-t pt-2.5 text-[11px]" style={{ borderColor: 'var(--specimen-border)' }}>
                    <span className="font-mono-metric" style={{ color: 'var(--specimen-verify)' }}>
                      {activePoint.metric}
                    </span>
                    <div className="flex items-center gap-1" role="group" aria-label="Forecast horizon checkpoints">
                      {SPECIMEN_POINTS.map((point) => {
                        const isSelected = point.id === activePoint.id;
                        return (
                          <button
                            key={point.id}
                            type="button"
                            onClick={() => setActivePointId(point.id)}
                            className="font-mono-metric rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer"
                            style={{
                              backgroundColor: isSelected ? 'var(--specimen-verify-soft)' : 'transparent',
                              color: isSelected ? 'var(--specimen-verify)' : 'var(--specimen-muted)',
                            }}
                          >
                            {point.horizon}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <p className="text-xs" style={{ color: 'var(--specimen-muted)' }}>
                  Academic &amp; Applied Training Pillars (verified from CV)
                </p>
              </div>
            )}

            {/* Factual Benchmark Summary Rows */}
            <dl
              className="mt-4 divide-y"
              style={{ borderColor: 'var(--specimen-border)' }}
            >
              {PROFILE.summaryFacts.map((item) => (
                <div
                  key={item.label}
                  className="py-3 first:pt-1 last:pb-0"
                  style={{ borderColor: 'var(--specimen-border)' }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs font-medium" style={{ color: 'var(--specimen-secondary)' }}>
                      {item.label}
                    </dt>
                    <dd
                      className="font-mono-metric text-sm font-semibold"
                      style={{ color: 'var(--specimen-ink)' }}
                    >
                      {item.value}
                    </dd>
                  </div>
                  <p className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--specimen-muted)' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
