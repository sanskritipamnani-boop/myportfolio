'use client';

import { usePathname } from 'next/navigation';
import { ThemeProvider } from '@/context/ThemeContext';
import Navigation from './Navigation';
import Footer from './Footer';
import styles from './LayoutWrapper.module.css';

type LayoutWrapperProps = {
  children: React.ReactNode;
};

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const isAboutPage = pathname === '/about';
  // Project case studies are full-screen reading pages: no top nav bar
  const isProjectPage = pathname?.startsWith('/work/');

  return (
    <ThemeProvider>
      <div className={styles.viewport}>
        {/* The main screen layer containing navigation, homepage content, and footer */}
        <div className={styles.mainScreen}>
          {!isProjectPage && <Navigation />}
          <main id="main-content">
            {children}
          </main>
          {!isAboutPage && !isProjectPage && <Footer />}
        </div>
      </div>
    </ThemeProvider>
  );
}
