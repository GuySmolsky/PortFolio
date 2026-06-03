import React from 'react';
import { FileText, Award, Layers, Server, Globe, CheckCircle2 } from 'lucide-react';
import { playUIFeedback } from '../utils/audio';

export default function About() {
  const frontendSkills = [
    'React', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 
    'Tailwind CSS', 'CSS3 / HTML5', 'GSAP Animation', 'Framer Motion'
  ];

  const backendSkills = [
    'Node.js', 'Express', 'Firebase Hosting', 'Cloud Firestore',
    'PostgreSQL', 'MongoDB', 'RESTful APIs', 'Git / GitHub'
  ];

  const handleDownloadCV = () => {
    playUIFeedback('success');
    window.open('/guy_smolski_cv.pdf', '_blank');
  };

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-[#030014]/50">
      <div className="absolute inset-0 z-0 bg-grid opacity-20" />
      <div className="absolute top-[30%] right-[5%] w-[25vw] h-[25vw] rounded-full ambient-light-3 z-0" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-3">
            [ SECTION // 01 ]
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tight">
            Engineering Profile
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mt-4" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Core Profile Info (Span 2 Cols) */}
          <div className="glass p-8 rounded-3xl md:col-span-2 flex flex-col justify-between border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                  <Award size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                  Fullstack Developer
                </h3>
              </div>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 font-medium">
                Hello! I am Guy Smolsky, a highly focused and creative Fullstack Developer who thrives at the intersection of robust backend system architecture and fluid frontend micro-interactions. My goal is to build beautiful, secure, and blazing-fast web applications.
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
                I approach software development with an artist's eye for pixel perfection and a systems engineer's obsession with clean, scalable code. Whether configuring complex databases, writing responsive APIs, or designing smooth scroll timelines, I deliver premium quality.
              </p>
            </div>
            
            {/* Quick stats indicators */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 mt-8">
              <div>
                <div className="font-display text-2xl md:text-3xl font-black text-indigo-300">6</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 tracking-wider mt-1">Applications Deployed</div>
              </div>
              <div>
                <div className="font-display text-2xl md:text-3xl font-black text-cyan-300">100%</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 tracking-wider mt-1">Responsive Score</div>
              </div>
              <div>
                <div className="font-display text-2xl md:text-3xl font-black text-emerald-300">&lt;50ms</div>
                <div className="text-[10px] font-mono uppercase text-gray-500 tracking-wider mt-1">API Response Latency</div>
              </div>
            </div>
          </div>

          {/* Card 2: Profile Picture & CV Download Trigger */}
          <button
            onClick={handleDownloadCV}
            onMouseEnter={() => playUIFeedback('hover')}
            className="group relative min-h-[340px] rounded-3xl border border-white/5 flex flex-col justify-end p-8 overflow-hidden transition-[border-color,transform,box-shadow] duration-300 hover:border-indigo-500/30 shadow-2xl hover:scale-[1.02]"
          >
            {/* Copied me.png user image from local project folders */}
            <img 
              src="/images/me.png" 
              alt="Guy Smolsky" 
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45 group-hover:opacity-75 group-hover:scale-105 transition-[transform,opacity] duration-700 ease-out z-0" 
            />
            {/* Premium glass dark gradient cover */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
            
            <div className="relative z-20 w-full text-left">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 backdrop-blur-md flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                <FileText size={18} />
              </div>
              
              <h3 className="font-display font-extrabold text-lg text-white tracking-wide mb-1 uppercase">
                Guy Smolsky
              </h3>
              <p className="text-gray-400 text-[10px] font-mono uppercase tracking-wider mb-6 block">
                [ Fullstack Developer ]
              </p>
              
              <div className="w-full py-3 rounded-xl bg-white text-black font-display font-bold text-[10px] tracking-widest uppercase text-center transition-colors group-hover:bg-indigo-500 group-hover:text-white shadow-xl">
                Download Resume PDF
              </div>
            </div>
          </button>

          {/* Card 3: Frontend Skills Bento */}
          <div className="glass p-8 rounded-3xl border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400">
                <Layers size={20} />
              </div>
              <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
                Frontend Artistry
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {frontendSkills.map((skill) => (
                <div
                  key={skill}
                  onMouseEnter={() => playUIFeedback('hover')}
                  className="px-3 py-1.5 rounded-xl border border-white/5 bg-white/2 hover:border-cyan-500/30 hover:bg-cyan-500/5 text-gray-300 text-xs font-mono transition-all duration-300 hover:text-cyan-200"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Backend Skills Bento */}
          <div className="glass p-8 rounded-3xl border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400">
                <Server size={20} />
              </div>
              <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
                Backend Architecture
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {backendSkills.map((skill) => (
                <div
                  key={skill}
                  onMouseEnter={() => playUIFeedback('hover')}
                  className="px-3 py-1.5 rounded-xl border border-white/5 bg-white/2 hover:border-emerald-500/30 hover:bg-emerald-500/5 text-gray-300 text-xs font-mono transition-all duration-300 hover:text-emerald-200"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Card 5: Engineering Principles */}
          <div className="glass p-8 rounded-3xl border-white/5 shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                <Globe size={20} />
              </div>
              <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
                Engineering Integrity
              </h3>
            </div>
            
            <ul className="space-y-3.5 text-xs font-medium text-gray-400">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={14} className="text-indigo-400 mt-0.5 shrink-0" />
                <span>Responsive-first, fluid mobile layout compatibility.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={14} className="text-cyan-400 mt-0.5 shrink-0" />
                <span>Modern component modularization with reusable UI tokens.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                <span>Optimized asset sizing and code-splitting compilation.</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
