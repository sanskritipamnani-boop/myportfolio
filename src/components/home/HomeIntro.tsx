'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './HomeIntro.module.css';

// Short intro between the hero and Selected Work. Key phrases get the About page's
// marker highlight, wiping in one after another when the intro scrolls into view.
export default function HomeIntro() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const reduceMotion = useReducedMotion();
  const on = inView || !!reduceMotion;

  const hl = (color: string, delay: string) =>
    `${styles.highlight} ${styles[color]} ${styles[delay]} ${on ? styles.highlightOn : ''}`;

  return (
    <section ref={ref} className={styles.section} aria-label="Introduction">
      <div className={styles.inner}>
        <motion.div
          className={styles.text}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={on ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.lead}>
            I am a <mark className={hl('pink', 'd0')}>final-year Product Design student</mark> who loves{' '}
            <mark className={hl('yellow', 'd1')}>prototyping.</mark> I turn research into{' '}
            <mark className={hl('green', 'd2')}>clear flows, interfaces and design systems</mark>, and
            experiment with <mark className={hl('peach', 'd3')}>code and AI</mark> along the way.
          </p>
        </motion.div>

        <motion.div
          className={styles.photoWrap}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={on ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Photo; on hover it swaps to the pixel doodle in the same frame */}
          <div className={styles.frame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/image_sans.png" alt="Sanskriti Pamnani" className={styles.photo} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/doodleme.png" alt="" aria-hidden="true" className={styles.doodle} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
