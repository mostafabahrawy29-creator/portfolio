import { useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ProjectCard } from './ProjectCard';

/**
 * Projects Showcase Section — Interactive Bento Grid with Category Filtering.
 * Computes asymmetric 6-column spans per filter count so rows stay proportional
 * with zero cramped columns across tablet and desktop viewports.
 */
export function ProjectsSection({ onPendingDemo }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useReveal();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  // Compute responsive bento column span based on filtered project count
  // Ensures zero orphan half-width rows across 1, 2, 3, 4, or 5+ projects
  const getLayoutProps = (index, total) => {
    if (total === 1) {
      return { spanClass: 'lg:col-span-6', isWide: true };
    }
    if (total === 2) {
      return { spanClass: 'lg:col-span-3', isWide: false };
    }
    if (total === 3) {
      return index === 0
        ? { spanClass: 'lg:col-span-6', isWide: true }
        : { spanClass: 'lg:col-span-3', isWide: false };
    }
    if (total % 2 === 1) {
      // Odd count (e.g., 5 projects): Full flagship + balanced 50/50 pairs
      return index === 0
        ? { spanClass: 'lg:col-span-6', isWide: true }
        : { spanClass: 'lg:col-span-3', isWide: false };
    }
    // Even count >= 4 (e.g., 4 ML projects): Flagship + 50/50 pair + Full final case study
    if (index === 0 || index === total - 1) {
      return { spanClass: 'lg:col-span-6', isWide: true };
    }
    return { spanClass: 'lg:col-span-3', isWide: false };
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-reveal="visible"
      className="border-t pt-18 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Selected Case Studies
            </h2>
            <p
              className="mt-3 max-w-[60ch] text-base leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Applied statistical modeling, time-series forecasting, and supervised machine learning pipelines with reproducible repositories.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-col gap-2 lg:items-end">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border p-1.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className="rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer sm:text-sm"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                      color: isActive ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p
              aria-live="polite"
              className="font-mono-metric text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>
        </div>

        {/* Asymmetric Case-Study Bento Grid */}
        <div key={activeCategory} className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-6">
          {filteredProjects.map((project, index) => {
            const { spanClass, isWide } = getLayoutProps(index, filteredProjects.length);
            return (
              <div
                key={project.id}
                className={`filter-card-enter ${spanClass}`}
                style={{ animationDelay: `${Math.min(index * 55, 165)}ms` }}
              >
                <ProjectCard
                  project={project}
                  spanClass="h-full"
                  isWide={isWide}
                  onPendingDemo={onPendingDemo}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
