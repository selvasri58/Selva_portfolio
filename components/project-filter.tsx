'use client';

import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/project-card';
import type { Project } from '@/lib/projects';

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState('All');
  const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))];
  const visibleProjects = useMemo(
    () => active === 'All' ? projects : projects.filter((project) => project.category === active),
    [active, projects],
  );

  return (
    <>
      <div className="project-filter-wrap" aria-label="Filter projects by category">
        <div className="project-filter" role="group" aria-label="Project categories">
          {categories.map((category) => {
            const count = category === 'All' ? projects.length : projects.filter((project) => project.category === category).length;
            return (
              <button
                className={`filter-button${active === category ? ' active' : ''}`}
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
              >
                {category}<span>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="filter-result-count">Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      </div>
      {visibleProjects.length > 0 ? (
        <div className="project-grid" aria-live="polite">
          {visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      ) : <p className="filter-empty">No projects in this category yet.</p>}
    </>
  );
}
