import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 bg-aura" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-grid" aria-hidden="true" />

      <Header />

      <main key={pathname} className="relative flex-1 animate-fade-up">
        {children}
      </main>
      <Footer />
    </div>
  );
}
