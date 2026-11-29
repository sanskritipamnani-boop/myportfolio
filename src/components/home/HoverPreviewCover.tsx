'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { MediaType } from '@/data/projects';
import styles from './HoverPreviewCover.module.css';

type HoverPreviewCoverProps = {
  thumbnail: MediaType;
  /** The project's hero video / Lottie, played while the cover is hovered */
  preview?: MediaType;
  /** True while the pointer is over the cover link */
  active: boolean;
  alt: string;
  priority?: boolean;
};

// Still cover image; on hover the project's hero media fades in over it and plays
// from the start. The media only loads on the first hover.
export default function HoverPreviewCover({
  thumbnail,
  preview,
  active,
  alt,
  priority = false,
}: HoverPreviewCoverProps) {
  const reduceMotion = useReducedMotion();
  const [armed, setArmed] = useState(false); // has been hovered at least once
  const [ready, setReady] = useState(false); // preview has a frame to show
  const videoRef = useRef<HTMLVideoElement>(null);
  const lottieRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<import('lottie-web').AnimationItem | null>(null);

  const isLottie = preview?.type === 'lottie' || preview?.src.endsWith('.json');
  const enabled = !!preview && !reduceMotion;
  const playing = enabled && active;

  useEffect(() => {
    if (playing) setArmed(true);
  }, [playing]);

  // Video: play from the start on hover, pause on leave
  useEffect(() => {
    if (isLottie) return;
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing, armed, isLottie]);

  // Lottie: load once on first hover, then play/pause with hover
  useEffect(() => {
    if (!isLottie || !armed || !preview || animRef.current || !lottieRef.current) return;
    let cancelled = false;
    import('lottie-web').then((mod) => {
      if (cancelled || !lottieRef.current) return;
      const lottie = mod.default || mod;
      const anim = lottie.loadAnimation({
        container: lottieRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: false,
        path: preview.src,
        rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
      });
      anim.addEventListener('DOMLoaded', () => setReady(true));
      animRef.current = anim;
    });
    return () => {
      cancelled = true;
    };
  }, [armed, isLottie, preview]);

  useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (playing) anim.goToAndPlay(0, true);
    else anim.pause();
  }, [playing, ready]);

  useEffect(() => () => animRef.current?.destroy(), []);

  const showPreview = playing && ready;

  return (
    <div className={styles.cover}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnail.src}
        alt={alt}
        className={styles.image}
        loading={priority ? 'eager' : 'lazy'}
        style={{
          objectPosition: thumbnail.objectPosition || 'center center',
          transform: thumbnail.transform || undefined,
        }}
      />

      {enabled && armed && (
        isLottie ? (
          <div
            ref={lottieRef}
            aria-hidden="true"
            className={`${styles.preview} ${showPreview ? styles.previewVisible : ''}`}
          />
        ) : (
          <video
            ref={videoRef}
            src={preview!.src}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setReady(true)}
            className={`${styles.preview} ${showPreview ? styles.previewVisible : ''}`}
            style={{
              objectPosition: preview!.objectPosition || 'center center',
              transform: preview!.transform || undefined,
              transformOrigin: preview!.transformOrigin || undefined,
            }}
          />
        )
      )}
    </div>
  );
}
