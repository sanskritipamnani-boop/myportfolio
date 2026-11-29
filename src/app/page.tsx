'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/home/Hero';
import HomeIntro from '@/components/home/HomeIntro';
import SelectedWork from '@/components/home/SelectedWork';
import Playground from '@/components/home/Playground';
import AboutPreview from '@/components/home/AboutPreview';
import WorkPlayToggle from '@/components/shared/WorkPlayToggle';
import Container from '@/components/layout/Container';
import { markHomeVisited } from '@/lib/navHistory';
import styles from './page.module.css';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'work' | 'play'>('work');
  const [isToggleVisible, setIsToggleVisible] = useState(false);

  useEffect(() => {
    markHomeVisited();
  }, []);
  // Listen to hash change to switch tabs automatically or scroll to contact
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#playground' || hash === '#play') {
        setActiveTab('play');
      } else if (hash === '#work') {
        setActiveTab('work');
      } else if (hash === '#contact') {
        setTimeout(() => {
          const footer = document.getElementById('contact');
          if (footer) {
            footer.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          }
        }, 150);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Listen to scroll position to show/hide the floating switcher dynamically
  useEffect(() => {
    const handleScroll = () => {
      // Show toggle only when scrolled down into the projects section (scrollY > 300)
      if (window.scrollY > 300) {
        setIsToggleVisible(true);
      } else {
        setIsToggleVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Main homepage container wrapper */}
      <div id="main-homepage-wrapper">
        <Hero />
        
        {/* Solid scrollable container wrapper that overlays and covers the fixed hero background */}
        <div className={styles.scrollableContent}>
          {/* Intro stays pinned (desktop) while Selected Work slides up over it; the wrapper ends the pin there */}
          <div className={styles.introStack}>
          <HomeIntro />

          <section id="work-play-section" className={styles.contentSection}>
            <Container>
              <div className={`${styles.toggleWrapper} ${isToggleVisible ? styles.toggleVisible : ''}`}>
                <WorkPlayToggle activeTab={activeTab} onChange={setActiveTab} />
              </div>
            </Container>

            {activeTab === 'work' ? (
              <div id="work-tabpanel" role="tabpanel" aria-labelledby="work-tab">
                <SelectedWork />
              </div>
            ) : (
              <div id="play-tabpanel" role="tabpanel" aria-labelledby="play-tab">
                <Playground />
              </div>
            )}
          </section>
          </div>

          {activeTab === 'work' && <AboutPreview />}
        </div>
      </div>

    </>
  );
}
