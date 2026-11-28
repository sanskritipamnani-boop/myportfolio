'use client';

import type { Project } from '@/data/projects';
import styles from './CaseStudyHeader.module.css';

type CaseStudyHeaderProps = {
  project: Project;
  totalProjects: number;
  onClose: () => void;
};

export default function CaseStudyHeader({
  project,
  totalProjects,
}: CaseStudyHeaderProps) {
  const categoryYearLabel = project.categories.join(' • ').toUpperCase();

  return (
    <header className={styles.header}>
      {/* Top Utility Row (back navigation is the floating arrow on the page) */}
      <div className={styles.topRow}>

        <span className={styles.counter} aria-label={`Project ${project.number} of ${totalProjects}`}>
          {project.number} / {String(totalProjects).padStart(2, '0')}
        </span>
      </div>

      {/* Main Editorial Header Info */}
      <div className={styles.titleWrap}>
        <div className={styles.categoryMeta}>{categoryYearLabel}</div>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
      </div>
    </header>
  );
}
