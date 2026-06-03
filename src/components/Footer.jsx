import React from 'react';
import { ArrowUp } from 'lucide-react';
import { playUIFeedback } from '../utils/audio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e) => {
    e.preventDefault();
    playUIFeedback('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#030014] border-t border-white/5 py-12 relative overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Brand Copyright */}
        <div className="text-left">
          <div className="font-display font-black text-sm tracking-widest text-white uppercase mb-1">
            Guy Smolsky
          </div>
          <div className="font-mono text-[10px] text-gray-600 uppercase tracking-widest">
            © {currentYear} // ALL RIGHTS RESERVED
          </div>
        </div>

        {/* Dynamic scroll top button */}
        <button
          onClick={handleScrollTop}
          onMouseEnter={() => playUIFeedback('hover')}
          className="magnetic-target p-3.5 rounded-full border border-white/5 bg-white/2 hover:border-indigo-500/20 text-gray-500 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
          aria-label="Scroll to top"
          data-cursor-text="Scroll Up"
        >
          <ArrowUp size={16} />
        </button>

        {/* Minimal Coordinates tag */}
        <div className="font-mono text-[9px] text-gray-700 tracking-wider uppercase text-center sm:text-right">
          STACK: NEXT.JS + MERN + DEVOPS<br />
          COMPILED IN: VITE // TAILWIND
        </div>

      </div>
    </footer>
  );
}
