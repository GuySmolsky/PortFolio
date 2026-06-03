import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Mail } from 'lucide-react';
import { playUIFeedback, toggleMute, getMutedStatus } from '../utils/audio';

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Navbar() {
  const [muted, setMuted] = useState(getMutedStatus());
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMuteToggle = () => {
    const nextMuted = toggleMute();
    setMuted(nextMuted);
    if (!nextMuted) {
      setTimeout(() => playUIFeedback('success'), 100);
    }
  };

  const navLinks = [
    { label: 'Experience', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Terminal', href: '#terminal' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    playUIFeedback('click');
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 bg-[#030014]/90 backdrop-blur-md border-b border-white/5 shadow-2xl shadow-black/30'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo brand */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="group relative flex items-center gap-2 font-display font-extrabold text-xl tracking-wider text-white"
          >
            <span className="relative z-10 font-mono text-indigo-400 font-bold">&lt;</span>
            <span className="relative z-10 group-hover:text-indigo-400 transition-colors duration-300">GUY SMOLSKY</span>
            <span className="relative z-10 font-mono text-cyan-400 font-bold">/&gt;</span>
            <div className="absolute inset-0 scale-75 bg-indigo-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 font-display text-sm font-medium tracking-wide">
            <ul className="flex items-center gap-8 text-gray-400">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="relative py-2 hover:text-white transition-colors duration-300 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Separator line */}
            <div className="w-[1px] h-4 bg-white/10" />

            {/* Quick social links */}
            <div className="flex items-center gap-4 text-gray-400">
              <a
                href="https://github.com/guysmolsky"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playUIFeedback('hover')}
                onClick={() => playUIFeedback('click')}
                className="hover:text-white transition-colors animate-pulse-slow"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/guysmolsky"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playUIFeedback('hover')}
                onClick={() => playUIFeedback('click')}
                className="hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>

            {/* Audio Feedback Controller */}
            <button
              onClick={handleMuteToggle}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 ${
                muted
                  ? 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20'
                  : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300 shadow-md shadow-indigo-500/5'
              }`}
              onMouseEnter={() => playUIFeedback('hover')}
              aria-label="Toggle Sound Effects"
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {muted ? 'Sound Off' : 'Sound On'}
              </span>
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={handleMuteToggle}
              className={`p-2 rounded-full border transition-colors ${
                muted
                  ? 'border-white/10 bg-white/5 text-gray-400'
                  : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300'
              }`}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            <button
              onClick={() => {
                playUIFeedback('click');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 border border-white/10 bg-white/5 rounded-full text-white"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#030014]/98 backdrop-blur-2xl transition-all duration-500 md:hidden flex flex-col justify-center px-12 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-8 text-2xl font-display font-semibold tracking-wide">
          {navLinks.map((link, idx) => (
            <li
              key={link.label}
              style={{
                transitionDelay: `${idx * 75}ms`,
                transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
              className="transition-all duration-500"
            >
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-gray-400 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="w-full h-[1px] bg-white/10 my-10" />

        <div className="flex gap-6 text-gray-400 justify-start">
          <a
            href="https://github.com/guysmolsky"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            <GithubIcon size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/guysmolsky"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            <LinkedinIcon size={24} />
          </a>
          <a
            href="mailto:guysmolski@outlook.com"
            className="hover:text-white transition-colors"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </>
  );
}
