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
      <motion.div
        className={styles.bubble}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.6, y: 12 }}
        animate={inView || reduceMotion ? { opacity: 1, scale: 1, y: 0 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: reduceMotion ? 0 : 0.85 }}
      >
        <span className={styles.bubbleText}>
          See other projects and things I&apos;ve been up to
        </span>
        <span className={styles.bubbleCta}>
          Take a look <span aria-hidden="true">→</span>
        </span>
      </motion.div>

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

      {/* Hand-drawn arrow from the beaver down to the More Projects section */}
      <motion.span
        className={styles.arrow}
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, y: -10 }}
        animate={inView || reduceMotion ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.4, delay: reduceMotion ? 0 : 1.2 }}
      >
        <svg viewBox="0 0 60 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 4 C 10 30, 52 60, 26 108" />
          <path d="M12 94 L 26 110 L 38 92" />
        </svg>
      </motion.span>
    </a>
  );
}
