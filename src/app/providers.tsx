'use client';

import { useCallback, useState, type ReactNode } from 'react';
import { ModalProvider } from '../context/ModalContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GlobalCTA from '../components/GlobalCTA';
import ScrollToTop from '../components/ScrollToTop';
import LogoIntro from '../components/intro/LogoIntro';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

export default function Providers({ children }: { children: ReactNode }) {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <ModalProvider>
      <div className="flex flex-col min-h-screen bg-bg-light">
        {/* Logo Intro - plays on every refresh */}
        {!introComplete && <LogoIntro onComplete={handleIntroComplete} />}

        {/* ScrollToTop handles window positioning on route changes */}
        <ScrollToTop />

        {/* Header/Navbar */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Global CTA — end of every page, before footer */}
        <GlobalCTA />

        {/* Footer */}
        <Footer />

        {/* Floating WhatsApp Button */}
        <FloatingWhatsApp />
      </div>
    </ModalProvider>
  );
}
