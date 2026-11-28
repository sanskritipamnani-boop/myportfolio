import Container from '@/components/layout/Container';
import ProjectPreview from './ProjectPreview';
import MoreProjects from './MoreProjects';
import SeeMoreCard from './SeeMoreCard';
import { projects } from '@/data/projects';
import styles from './SelectedWork.module.css';

export default function SelectedWork() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-heading">
      {/* Container header for single line label and caption */}
      <Container>
        <header className={styles.header}>
          <h2 id="work-heading" className={styles.sectionHeading}>
            <span className={`label ${styles.sectionLabel}`}>Selected Work</span>
            <span className={styles.introInline}> — A curated selection of case studies, design systems, and digital products.</span>
          </h2>
        </header>
      </Container>

      {/* 2×2 project grid: three projects + the beaver "see more" card */}
      <div className={`${styles.list} ${styles.grid}`} role="list">
        {projects
          .filter((p) => p.id !== 'whatsapp')
          .map((project, i) => (
            <div key={project.id} role="listitem" className={styles.listItem}>
              <ProjectPreview project={project} index={i} variant="grid" />
            </div>
          ))}
        <div role="listitem" className={styles.listItem}>
          <SeeMoreCard />
        </div>
      </div>

      {/* More projects, ideas and solutions horizontal scroll section */}
      <MoreProjects />
    </section>
  );
}
