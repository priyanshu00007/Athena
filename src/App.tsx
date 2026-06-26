import { useState, useRef, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';
import type Lenis from 'lenis';

import { SmoothCursor } from './components/ui/smooth-cursor';
import LoadingScreen from './components/ui/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';

import ParticleBackground from './components/effects/ParticleBackground';
import usePreventInspect from './hooks/usePreventInspect';
import ChatbotWidget from './components/chatbot/ChatbotWidget';
import HomePage from './pages/HomePage';
import ServicesPage from './components/services/ServicesPage';
import PortfolioPage from './components/portfolio/PortfolioPage';
import PricingPage from './components/pricing/PricingPage';
import AiToolsPage from './components/ai-tools/AiToolsPage';
import ContactPage from './components/contact/ContactPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);
  usePreventInspect();

  useEffect(() => {
    let rafId: number;
    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      const raf = (time: number) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
    };
    initLenis();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisRef.current) lenisRef.current.destroy();
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      const revealEls = section.querySelectorAll('.reveal');
      if (revealEls.length) {
        gsap.set(revealEls, { y: 30, opacity: 0 });
        ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(revealEls, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          },
          once: true,
        });
      }
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [activeTab]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = useCallback((tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false, duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <PageTransition pageKey="home">
            <HomePage navigateTo={navigateTo} />
          </PageTransition>
        );
      case 'services':
        return (
          <PageTransition pageKey="services">
            <ServicesPage />
          </PageTransition>
        );
      case 'portfolio':
        return (
          <PageTransition pageKey="portfolio">
            <PortfolioPage />
          </PageTransition>
        );
      case 'pricing':
        return (
          <PageTransition pageKey="pricing">
            <PricingPage />
          </PageTransition>
        );
      case 'ai-tools':
        return (
          <PageTransition pageKey="ai-tools">
            <AiToolsPage />
          </PageTransition>
        );
      case 'contact':
        return (
          <PageTransition pageKey="contact">
            <ContactPage />
          </PageTransition>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return <LoadingScreen onFinish={() => setLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-slate-100 font-sans selection:bg-white/30 selection:text-white overflow-x-hidden cursor-none">
      <SmoothCursor />
      <ParticleBackground />

      <Navbar
        activeTab={activeTab}
        navigateTo={navigateTo}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrolled={scrolled}
      />

      <main className="relative z-10 pt-20">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <ChatbotWidget />
      <Footer navigateTo={navigateTo} />
    </div>
  );
}
