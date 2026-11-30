import { ExternalLink, Github, Info } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';

/**
 * Case-Study Bento Card
 * Displays problem & dataset scale, methodology & stack, bold JetBrains Mono
 * evaluation metric badges, verified GitHub repository link, and Live Demo action.
 */
export function ProjectCard({ project, spanClass, isWide, onPendingDemo }) {
  const hasLiveDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim());
  const isFeatured = Boolean(project.featured);
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt({
    max: isWide ? 10 : 14,
    scale: 1.025,
  });

  return (
    <article className={`project-card-shell ${spanClass}`}>
      <div
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`project-card-surface tilt-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 ${
          isWide ? 'lg:grid lg:grid-cols-12 lg:gap-8' : ''
        }`}
        style={{
          backgroundColor: isFeatured ? 'var(--bg-surface-featured)' : 'var(--bg-surface)',
          borderColor: isFeatured ? 'var(--border-strong)' : 'var(--border-subtle)',
        }}
      >
        {/* Left / Main Narrative Block */}
        <div className={isWide ? 'flex flex-col justify-between lg:col-span-7' : 'flex flex-col'}>
          <div>
            {/* Category Technical Tags & Supervision Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="font-mono-metric rounded-md px-2.5 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {cat}
                  </span>
                ))}
              </div>
              {project.supervision && (
                <span
                  className="font-body text-xs font-medium"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {project.supervision}
                </span>
              )}
            </div>

            {/* Project Title & Subtitle */}
            <h3
              className={`font-display mt-4 font-bold tracking-[-0.02em] ${
                isFeatured ? 'text-2xl sm:text-[1.85rem]' : 'text-xl sm:text-2xl'
              }`}
              style={{ color: 'var(--ink-primary)', lineHeight: 1.18 }}
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
              {project.subtitle}
            </p>

            {/* Structured Problem & Methodology Blocks (65ch reading measure) */}
            <dl className="mt-5 max-w-[65ch] space-y-3.5 text-sm leading-relaxed sm:text-[15px]">
              <div>
                <dt
                  className="font-display text-xs font-semibold uppercase tracking-wide"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Problem &amp; Dataset Scale
                </dt>
                <dd className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {project.problemAndScale}
                </dd>
              </div>

              <div>
                <dt
                  className="font-display text-xs font-semibold uppercase tracking-wide"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Methodology &amp; Pipeline
                </dt>
                <dd className="mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {project.methodology}
                </dd>
              </div>
            </dl>
          </div>

          {/* Technical Stack Tags (JetBrains Mono) */}
          <div className="mt-6 flex flex-wrap gap-1.5" aria-label="Technical stack">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="tech-tag rounded-md px-2.5 py-1 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right / Bottom Telemetry & Action Rail */}
        <div
          className={`flex flex-col justify-between ${
            isWide
              ? 'mt-6 border-t pt-6 lg:col-span-5 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
              : 'mt-6 border-t pt-5'
          }`}
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Bold Monospace Evaluation Metric Badges */}
          <div>
            <p
              className="font-display text-xs font-semibold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Verified Evaluation &amp; Scope
            </p>
            <dl
              className={`mt-3 grid gap-2.5 ${
                isWide
                  ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-1'
                  : project.metrics.length === 3
                    ? 'grid-cols-2 sm:grid-cols-3'
                    : 'grid-cols-2'
              }`}
            >
              {project.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`metric-badge flex flex-col justify-between rounded-xl px-4 py-3 ${
                    !isWide && project.metrics.length === 3 && idx === 2
                      ? 'col-span-2 sm:col-span-1'
                      : ''
                  }`}
                >
                  <dt className="font-body text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {metric.label}
                  </dt>
                  <dd
                    className={`font-mono-metric mt-1 font-semibold tracking-tight ${
                      isFeatured && idx < 2 ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                    }`}
                    style={{
                      color:
                        isFeatured && idx === 0
                          ? 'var(--accent-verify)'
                          : 'var(--ink-primary)',
                    }}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Action Buttons: GitHub + Live Demo */}
          {/* // TODO: Paste liveDemoUrl in src/data/portfolioData.js to activate Live Demo links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap sm:text-sm"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Code</span>
            </a>

            {hasLiveDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap sm:text-sm"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onPendingDemo(project.title)}
                className="btn-secondary inline-flex min-w-[140px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium whitespace-nowrap opacity-85 cursor-pointer sm:text-sm"
                title="TODO: Add liveDemoUrl in src/data/portfolioData.js"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Demo Pending</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
