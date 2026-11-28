'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './SeeMoreCard.module.css';

// Fourth cell of the Selected Work grid: the beaver jumps in from the
// bottom-right corner and "says" the link to the rest of the work.
export default function SeeMoreCard() {
  const reduceMotion = useReducedMotion();
  // Trigger from the card (the beaver itself starts off-screen, so it can't be the trigger)
  const cardRef = useRef<HTMLAnchorElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '0px 0px -25% 0px' });

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('more-projects');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <a ref={cardRef} href="#more-projects" className={styles.card} onClick={handleClick}>
      <span className={styles.scene}>
      {/* Bubble fades in only after the beaver has landed (no movement) */}
      <motion.span
        className={styles.bubble}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={inView || reduceMotion ? { opacity: 1 } : undefined}
        transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.95 }}
      >
        <span className={styles.bubbleText}>
          See other projects and things I&apos;ve been up to
        </span>
      </motion.span>

      <motion.img
        src="/BEAVER.png"
        alt=""
        aria-hidden="true"
        className={styles.beaver}
        initial={reduceMotion ? false : { x: '60vw', y: '45vh', rotate: 25, opacity: 0 }}
        animate={
          reduceMotion
            ? { opacity: 1 }
            : !inView
            ? undefined
            : {
                // Leap from the screen corner in an arc, land with a little bounce
                x: ['60vw', '22vw', '0vw', '0vw'],
                y: ['45vh', '-18vh', '0vh', '0vh'],
                rotate: [25, -12, 4, 0],
                opacity: [0, 1, 1, 1],
                scaleY: [1, 1, 0.86, 1],
              }
        }
        transition={{ duration: 0.9, times: [0, 0.45, 0.8, 1], ease: 'easeOut' }}
      />

      {/* Hand-drawn arrow from the beaver down to the More Projects section: draws itself once, then stays still */}
      <span className={styles.arrow} aria-hidden="true">
        <svg viewBox="0 0 60 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M40 4 C 10 30, 52 60, 26 108"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={inView || reduceMotion ? { pathLength: 1 } : undefined}
            transition={{ duration: 0.7, delay: reduceMotion ? 0 : 1.0, ease: 'easeInOut' }}
          />
          <motion.path
            d="M12 94 L 26 110 L 38 92"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={inView || reduceMotion ? { pathLength: 1 } : undefined}
            transition={{ duration: 0.3, delay: reduceMotion ? 0 : 1.65, ease: 'easeOut' }}
          />
        </svg>
      </span>
      </span>
    </a>
  );
}
