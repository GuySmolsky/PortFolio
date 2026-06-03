import React, { useState, useEffect, useRef } from 'react';
import { Terminal, ShieldAlert, Check } from 'lucide-react';
import { playUIFeedback } from '../utils/audio';

export default function TerminalConsole() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'SSH guy@brain.smolsky.net -p 2026' },
    { type: 'system', text: 'Connecting to host secure gateway...' },
    { type: 'success', text: 'Connection Established. TLS v1.3 handshake successful.' },
    { type: 'system', text: 'SMOLSKY-OS v4.1.0-LTS (x86_64-pc-linux-gnu)' },
    { type: 'system', text: 'System load: 0.12 // RAM occupancy: 42% // Connections: Active' },
    { type: 'warning', text: 'Type "help" or "/help" to list available developer query commands.' },
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom on history change
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
    playUIFeedback('terminal');
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput('');
    playUIFeedback('click');

    if (!cmd) return;

    // Append command to history
    const commandLog = { type: 'command', text: `$ ${input}` };
    const newHistory = [...history, commandLog];

    let reply = [];

    switch (cmd) {
      case 'help':
      case '/help':
        reply = [
          { type: 'info', text: 'Available query commands:' },
          { type: 'text', text: '  about      - Display Guy\'s developer profile.' },
          { type: 'text', text: '  skills     - Print technical expertise matrix.' },
          { type: 'text', text: '  projects   - Summarize the six deployed web products.' },
          { type: 'text', text: '  system     - Check simulated CPU, memory, and runtime diagnostics.' },
          { type: 'text', text: '  contact    - Retrieve official email and social endpoints.' },
          { type: 'text', text: '  secret     - Execute restricted easter-egg node query.' },
          { type: 'text', text: '  clear      - Clear the console buffer.' },
        ];
        break;
      case 'about':
        reply = [
          { type: 'info', text: 'GUY SMOLSKY // PROFILE SUMMARY' },
          { type: 'text', text: '  Fullstack Developer who focuses on creating immersive client-side micro-interactions' },
          { type: 'text', text: '  and robust, scalable database architectures.' },
          { type: 'text', text: '  Passionate about clean modular code, performance metrics, and sleek user UI layouts.' },
        ];
        break;
      case 'skills':
        reply = [
          { type: 'info', text: 'GUY SMOLSKY // TECHNICAL STACK MATRIX' },
          { type: 'success', text: '  [FRONTEND CORE]  - React, Next.js, ES6 JavaScript, TypeScript, Tailwind CSS' },
          { type: 'success', text: '  [ANIMATION UI]   - GSAP, ScrollTrigger, Lenis Smooth Scroll, Framer Motion' },
          { type: 'success', text: '  [BACKEND CORE]   - Node.js, Express, Firebase (Auth/Hosting/Firestore), REST APIs' },
          { type: 'success', text: '  [DATABASES]      - PostgreSQL, MongoDB, Cloud SQL Firestore' },
          { type: 'success', text: '  [DEV ENVIRONMENT]- Git/GitHub, Vite compiler, npm/npx orchestration, Docker (Basic)' },
        ];
        break;
      case 'projects':
        reply = [
          { type: 'info', text: 'GUY SMOLSKY // DEPLOYED PRODUCTS' },
          { type: 'text', text: '  1. Aether Studio   - Luxury Minimal Architecture Website (React/GSAP)' },
          { type: 'text', text: '  2. Vertex Capital  - Financial Assets Management Dashboard (Next.js/Shadcn)' },
          { type: 'text', text: '  3. Lumiere         - Luxury Skincare E-commerce (Next.js/Framer Motion)' },
          { type: 'text', text: '  4. Nova Network    - Cloud Monitoring & Node Map (Next.js/SVG Engine)' },
          { type: 'text', text: '  5. Synapse Connect - Creative Network Collaborative Workspace (Next.js/Radix)' },
          { type: 'text', text: '  6. Aura Premium    - Luxury Watch Configurator (Next.js/GSAP Timelines)' },
          { type: 'warning', text: '  (Click active "Live Link" buttons in the Project section to explore in browser)' },
        ];
        break;
      case 'system':
        reply = [
          { type: 'info', text: 'DIAGNOSTICS REPORT' },
          { type: 'text', text: '  System Status: OPERATIONAL' },
          { type: 'text', text: `  CPU Frequency: ${(2.4 + Math.random() * 1.2).toFixed(2)} GHz` },
          { type: 'text', text: '  Active Connections: ESTABLISHED (IL_TLV gateway)' },
          { type: 'text', text: '  Lighthouse Audit Target: Frontend Core: 100 // Performance: 98+' },
          { type: 'success', text: '  Integrations Check: ALL PASSED' },
        ];
        break;
      case 'contact':
        reply = [
          { type: 'info', text: 'OFFICIAL ENDPOINTS' },
          { type: 'text', text: '  Email: guysmolsky@gmail.com' },
          { type: 'text', text: '  GitHub: https://github.com/GuySmolsky' },
          { type: 'text', text: '  LinkedIn: https://www.linkedin.com/in/guysmolsky' },
        ];
        break;
      case 'secret':
        reply = [
          { type: 'warning', text: 'ACCESSING ENCRYPTED FILE: antigravity_chime.txt' },
          { type: 'success', text: '  "Why do fullstack developers wear glasses?"' },
          { type: 'text', text: '  "Because they can\'t C# (see sharp)!"' },
          { type: 'text', text: '  - Synthesizing easter egg sound success complete...' },
        ];
        setTimeout(() => playUIFeedback('success'), 300);
        break;
      case 'clear':
        setHistory([]);
        return;
      default:
        reply = [
          { type: 'error', text: `smolsky-os: command not found: "${cmd}"` },
          { type: 'warning', text: 'Type "help" to view a list of authorized diagnostic commands.' },
        ];
        break;
    }

    setHistory([...newHistory, ...reply]);
  };

  return (
    <section id="terminal" className="relative py-24 md:py-32 overflow-hidden bg-background">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-3">
            [ SECTION // 03 ]
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tight">
            Developer Command Center
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mt-4" />
        </div>

        {/* Terminal Core Widget */}
        <div 
          className="w-full glass rounded-3xl border border-white/5 shadow-2xl flex flex-col overflow-hidden text-left relative"
          style={{ height: '480px' }}
        >
          {/* Header Bar */}
          <div className="w-full py-4 px-6 border-b border-white/5 bg-black/40 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-indigo-400" />
              <span className="font-mono text-xs text-gray-400 font-bold uppercase tracking-wide">
                guy@brain.smolsky.net: ~ (SSH Session)
              </span>
            </div>
            {/* Window control buttons */}
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-grow p-6 overflow-y-auto font-mono text-[11px] md:text-xs leading-relaxed space-y-2 bg-[#040114]/90 custom-scroll selection:bg-indigo-500/30 selection:text-white">
            {history.map((log, idx) => (
              <div key={idx} className="whitespace-pre-wrap">
                {log.type === 'command' && (
                  <span className="text-indigo-300 font-bold">{log.text}</span>
                )}
                {log.type === 'system' && (
                  <span className="text-gray-500">{log.text}</span>
                )}
                {log.type === 'success' && (
                  <span className="text-emerald-400 font-medium">{log.text}</span>
                )}
                {log.type === 'warning' && (
                  <span className="text-amber-400 font-medium">{log.text}</span>
                )}
                {log.type === 'error' && (
                  <span className="text-rose-400 font-bold">{log.text}</span>
                )}
                {log.type === 'info' && (
                  <span className="text-cyan-400 font-bold uppercase tracking-wider">{log.text}</span>
                )}
                {log.type === 'text' && (
                  <span className="text-gray-300">{log.text}</span>
                )}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Form Input Bar */}
          <form 
            onSubmit={handleCommandSubmit}
            className="w-full py-4 px-6 border-t border-white/5 bg-black/40 flex items-center gap-3 relative"
          >
            <span className="font-mono text-indigo-400 text-xs font-bold select-none">$</span>
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder='Type "help" to retrieve commands...'
              className="flex-grow bg-transparent border-none outline-none font-mono text-xs text-white placeholder-gray-600 w-full"
              maxLength={40}
            />
            {/* Enter/Return Button indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-500 select-none">
              <span>RETURN</span>
              <Check size={8} />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
