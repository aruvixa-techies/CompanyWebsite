import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { captureUtmParams } from '../../utils/utm';
import { ScrollProgress } from '../ui/ScrollProgress';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    captureUtmParams();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A1F44] dark:bg-[#050914] dark:text-[#F8FAFC]">
      <ScrollProgress />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#3B82F6] focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
