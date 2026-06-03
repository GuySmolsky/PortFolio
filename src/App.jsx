import React, { useEffect } from 'react';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TerminalConsole from './components/TerminalConsole';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Detect mobile to disable heavy animations/custom scrolling
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    if (isMobile) return;

    // Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-indigo-500/30 selection:text-white">
      {/* Custom responsive cursor */}
      <CustomCursor />
      
      {/* Page Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="w-full relative z-10">
        <Hero />
        <About />
        <Projects />
        <TerminalConsole />
        <Contact />
      </main>

      {/* Page Footer */}
      <Footer />
    </div>
  );
}
