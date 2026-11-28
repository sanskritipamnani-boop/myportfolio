'use client';

import { useState } from 'react';
import Container from '@/components/layout/Container';
import ProjectPreview from './ProjectPreview';
import MoreProjects from './MoreProjects';
import SeeMoreCard from './SeeMoreCard';
import { projects } from '@/data/projects';
import styles from './SelectedWork.module.css';

type ViewMode = 'grid' | 'list';

export default function SelectedWork() {
  // Grid is the default; list brings back the original vertical stack
  const [view, setView] = useState<ViewMode>('grid');
  const isGrid = view === 'grid';

  return (
    <section className={styles.section} id="work" aria-labelledby="work-heading">
      {/* Container header for single line label and caption, with the grid/list switch on the right */}
      <Container>
        <header className={styles.header}>
          <h2 id="work-heading" className={styles.sectionHeading}>
            <span className={`label ${styles.sectionLabel}`}>Selected Work</span>
            <span className={styles.introInline}> — A curated selection of case studies, design systems, and digital products.</span>
          </h2>

          <div className={styles.viewToggle} role="group" aria-label="Project layout">
            <button
              type="button"
              className={`${styles.viewButton} ${isGrid ? styles.viewButtonActive : ''}`}
              aria-pressed={isGrid}
              aria-label="Grid view"
              title="Grid view"
              onClick={() => setView('grid')}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <rect x="2" y="2" width="7" height="7" rx="1.5" />
                <rect x="11" y="2" width="7" height="7" rx="1.5" />
                <rect x="2" y="11" width="7" height="7" rx="1.5" />
                <rect x="11" y="11" width="7" height="7" rx="1.5" />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.viewButton} ${!isGrid ? styles.viewButtonActive : ''}`}
              aria-pressed={!isGrid}
              aria-label="List view"
              title="List view"
              onClick={() => setView('list')}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <rect x="2" y="3" width="16" height="3.5" rx="1.25" />
                <rect x="2" y="8.25" width="16" height="3.5" rx="1.25" />
                <rect x="2" y="13.5" width="16" height="3.5" rx="1.25" />
              </svg>
            </button>
          </div>
        </header>
      </Container>

      {/* Grid: three projects + the beaver "see more" card. List: the original vertical stack */}
      <div className={`${styles.list} ${isGrid ? styles.grid : ''}`} role="list">
        {projects
          .filter((p) => p.id !== 'whatsapp')
          .map((project, i) => (
            <div key={project.id} role="listitem" className={styles.listItem}>
              <ProjectPreview project={project} index={i} variant={isGrid ? 'grid' : 'row'} />
            </div>
          ))}
        {isGrid && (
          <div role="listitem" className={`${styles.listItem} ${styles.seeMoreItem}`}>
            <SeeMoreCard />
          </div>
        )}
      </div>

      {/* More projects, ideas and solutions horizontal scroll section */}
      <MoreProjects />
    </section>
  );
}
