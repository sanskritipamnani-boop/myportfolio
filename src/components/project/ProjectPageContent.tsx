'use client';

import { useRouter } from 'next/navigation';
import type { Project } from '@/data/projects';
import ProjectCaseStudy from './ProjectCaseStudy';
import { wasHomeVisited } from '@/lib/navHistory';
import styles from './ProjectPageContent.module.css';

type ProjectPageContentProps = {
  project: Project;
  totalProjects: number;
};

export default function ProjectPageContent({ project, totalProjects }: ProjectPageContentProps) {
  const router = useRouter();

  const handleClose = () => {
    // Came from the homepage in this session: go back in history so the
    // homepage restores its scroll position. Opened directly: link home.
    if (wasHomeVisited()) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <div className={styles.page}>
      <button
        type="button"
        className={styles.backFab}
        onClick={handleClose}
        aria-label="Back to portfolio"
      >
        <span aria-hidden="true">←</span>
      </button>
      <div className={styles.wrapper}>
        <ProjectCaseStudy
          project={project}
          totalProjects={totalProjects}
          onClose={handleClose}
        />
      </div>
    </div>
  );
}
