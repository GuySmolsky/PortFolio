import React from 'react';
import { ExternalLink, Code, ArrowRight } from 'lucide-react';
import Card3D from './ui/Card3D';
import { playUIFeedback } from '../utils/audio';

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const projectsList = [
    {
      id: 'aether',
      title: 'Aether Studio',
      subtitle: 'Luxury Architecture',
      url: 'https://aether-architecture.web.app',
      github: 'https://github.com/GuySmolsky/Aether',
      tech: ['React', 'GSAP', 'Lenis Scroll', 'ScrollTrigger'],
      gradient: 'from-indigo-600 via-purple-700 to-indigo-900',
      shadow: 'shadow-indigo-500/10',
      description: 'An ultra-luxury digital experience designed for an architectural firm, incorporating advanced smooth inertia scroll structures and timeline layout animations.',
      image: '/images/aether.png'
    },
    {
      id: 'vertex',
      title: 'Vertex Capital',
      subtitle: 'Asset Management',
      url: 'https://vertex-capital-portfolio.web.app',
      github: 'https://github.com/GuySmolsky/Vertex',
      tech: ['Next.js', 'Tailwind CSS', 'Shadcn UI', 'React CountUp'],
      gradient: 'from-cyan-600 via-teal-700 to-cyan-900',
      shadow: 'shadow-cyan-500/10',
      description: 'A sophisticated wealth management portal featuring responsive bento-grids, interactive rate analyzers, and live capital return graphs.',
      image: '/images/vertex.png'
    },
    {
      id: 'lumiere',
      title: 'Lumiere',
      subtitle: 'Luxury Skincare E-commerce',
      url: 'https://lumiere-skincare-portfolio.web.app',
      github: 'https://github.com/GuySmolsky/Lumiere',
      tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'React Context'],
      gradient: 'from-amber-600 via-orange-700 to-amber-900',
      shadow: 'shadow-amber-500/10',
      description: 'An immersive digital flagship for organic cosmetics, focused around a premium skincare ritual timeline and highly polished e-commerce flows.',
      image: '/images/lumiere.png'
    },
    {
      id: 'nova',
      title: 'Nova Network',
      subtitle: 'Cloud Infrastructure Map',
      url: 'https://nova-infrastructure-dashboard.web.app',
      github: 'https://github.com/GuySmolsky/Nova',
      tech: ['Next.js', 'Recharts', 'SVG Map Engine', 'Command Palette'],
      gradient: 'from-emerald-600 via-teal-700 to-emerald-900',
      shadow: 'shadow-emerald-500/10',
      description: 'A futuristic cloud infrastructure monitoring suite centered on an interactive network node topology, real-time bandwidth streams, and shortcuts palette.',
      image: '/images/nova.png'
    },
    {
      id: 'synapse',
      title: 'Synapse Connect',
      subtitle: 'Creative Collaborative Workspace',
      url: 'https://synapse-creative-network.web.app',
      github: 'https://github.com/GuySmolsky/Synapse',
      tech: ['Next.js', 'Radix UI', 'React Spring', 'Tailwind CSS'],
      gradient: 'from-fuchsia-600 via-rose-700 to-fuchsia-900',
      shadow: 'shadow-fuchsia-500/10',
      description: 'A dynamic workspace tool with live user feeds, detailed hover card components, highly customized like indicators, and responsive workspace widgets.',
      image: '/images/synapse.png'
    },
    {
      id: 'aura',
      title: 'Aura Premium',
      subtitle: 'Luxury Watch Configurator',
      url: 'https://aura-watch-experience.web.app',
      github: 'https://github.com/GuySmolsky/Aura',
      tech: ['Next.js', 'GSAP Timeline', 'Lenis', 'Tailwind CSS'],
      gradient: 'from-rose-600 via-pink-700 to-rose-900',
      shadow: 'shadow-rose-500/10',
      description: 'An interactive watch builder platform allowing modular customizations of dials, internal watch chassis mechanical views, and smooth interactive configuration parameters.',
      image: '/images/aura.png'
    }
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full ambient-light-1 z-0" />
      <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] rounded-full ambient-light-2 z-0" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-3">
              [ SECTION // 02 ]
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tight">
              Deployed Portfolio Apps
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mt-4" />
          </div>
          <p className="max-w-md text-gray-400 text-xs font-medium font-mono uppercase tracking-wide leading-relaxed">
            A curation of my professional web products, live-deployed on Firebase Hosting and fully responsive.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project) => (
            <Card3D key={project.id} className="h-full">
              <div className="h-full glass rounded-3xl border border-white/5 overflow-hidden flex flex-col justify-between shadow-2xl relative group transition-colors duration-300 hover:border-white/10 hover:bg-white/3">
                
                {/* Visual Screenshot Header */}
                <div className="relative overflow-hidden border-b border-white/5 aspect-[5/3] select-none bg-[#030014]">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent opacity-60" />
                  
                  {/* Technology Overlay (sliding up on card hover) */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    {project.tech.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md border border-white/5 text-[9px] font-mono text-gray-300 tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-grow flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400 block mb-1">
                      {project.subtitle}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-white tracking-wide mb-3 uppercase group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6 font-medium">
                      {project.description}
                    </p>
                  </div>

                  {/* Redirection Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playUIFeedback('success')}
                      className="magnetic-target flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black font-display font-bold text-[10px] tracking-widest uppercase transition-transform hover:scale-105 active:scale-95"
                      data-cursor-text="Open App"
                    >
                      <span>Live Link</span>
                      <ExternalLink size={10} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playUIFeedback('click')}
                      className="magnetic-target flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-white/20 text-gray-300 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95"
                      data-cursor-text="Source Code"
                    >
                      <GithubIcon size={12} />
                      <span className="font-display font-bold text-[10px] tracking-widest uppercase">Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
