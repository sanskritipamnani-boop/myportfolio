'use client';

import { useRef, useState, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import Link from 'next/link';
import PixelatedThumbnail from '@/components/shared/PixelatedThumbnail';
import type { Project } from '@/data/projects';
import styles from './ProjectPreview.module.css';

type ProjectPreviewProps = {
  project: Project;
  index: number;
  /** 'grid' stacks image above text for the 2×2 Selected Work grid */
  variant?: 'row' | 'grid';
};

// Same highlight colours as the About page
const HIGHLIGHT_COLORS = ['highlightGreen', 'highlightPeach', 'highlightPink'] as const;

function renderWithHighlights(text: string, phrases: string[] = []): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = text;
  phrases.forEach((phrase, i) => {
    const at = rest.indexOf(phrase);
    if (at < 0) return;
    if (at > 0) out.push(rest.slice(0, at));
    out.push(
      <mark
        key={phrase}
        className={`${styles.highlight} ${styles[HIGHLIGHT_COLORS[i % HIGHLIGHT_COLORS.length]]}`}
        style={{ animationDelay: `${0.15 + i * 0.35}s` }}
      >
        {phrase}
      </mark>
    );
    rest = rest.slice(at + phrase.length);
  });
  if (rest) out.push(rest);
  return out;
}

export default function ProjectPreview({ project, index, variant = 'row' }: ProjectPreviewProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showCursorTip, setShowCursorTip] = useState(false);
  // Start the highlight wipe when the card is actually on screen
  const articleRef = useRef<HTMLElement>(null);
  const inView = useInView(articleRef, { once: true, amount: 0.35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <article
      ref={articleRef}
      className={`${styles.project} ${variant === 'grid' ? styles.projectGrid : ''} ${inView ? styles.inView : ''}`}
      id={`project-preview-${project.slug}`}
    >
      {/* 1. Image Visual Column Wrapper (Left) */}
      <div className={styles.mediaColumnWrapper}>

        <Link
          href={`/work/${project.slug}`}
          className={styles.mediaLink}
          aria-label={`Open ${project.title}`}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setShowCursorTip(true)}
          onPointerLeave={() => setShowCursorTip(false)}
        >
          <div className={styles.mediaWrapper}>
            <PixelatedThumbnail
              src={project.thumbnail.src}
              alt={project.thumbnail.alt || project.title}
              priority={index === 0}
              className={styles.media}
              objectPosition={project.thumbnail.objectPosition}
              transform={project.thumbnail.transform}
            />
          </div>

          {showCursorTip && (
            <div
              className={styles.cursorTip}
              style={{
                left: `${mousePos.x}px`,
                top: `${mousePos.y}px`,
              }}
            >
              View case study ↗
            </div>
          )}
        </Link>
      </div>

      {/* 2. Text Content Column (Right) */}
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.categories}>
            {project.categories.join(' · ')}
          </span>
        </div>

        <h3 className={styles.statement}>
          <Link href={`/work/${project.slug}`} className={styles.statementLink}>
            {renderWithHighlights(project.description, project.highlights)}
          </Link>
        </h3>

        <Link href={`/work/${project.slug}`} className={styles.viewLink}>
          View Case Study <span className={styles.arrow}>→</span>
        </Link>
      </div>
    </article>
  );
}
