import React, { useState } from 'react';
import { Send, Mail, Terminal, Sparkles } from 'lucide-react';
import { playUIFeedback } from '../utils/audio';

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

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success', 'error'
  const [steps, setSteps] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addStep = (text, delay) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setSteps((prev) => [...prev, text]);
        resolve();
      }, delay);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playUIFeedback('click');
    setLoading(true);
    setStatus(null);
    setSteps([]);

    // Animate a retro mailing process log!
    await addStep('> Initializing mail transport...', 200);
    await addStep('> Resolving smtp.brain.smolsky.net...', 300);
    await addStep('> TLS Handshake successful...', 400);
    await addStep('> Parsing payload parameters...', 300);
    await addStep('> Transferring payload (2.4KB)...', 400);
    await addStep('> SMTP Server accepted payload. Code: 250 OK.', 400);
    
    setLoading(false);
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    playUIFeedback('success');
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-[#030014]/30">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full ambient-light-3 z-0" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 text-left">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-3">
            [ SECTION // 04 ]
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tight">
            Connect Channels
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Channel Info Cards (Left 2 Columns) */}
          <div className="lg:col-span-2 space-y-6 text-left">
            <h3 className="font-display font-bold text-xl text-white uppercase tracking-wide mb-2">
              Say Hello
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-medium">
              If you are looking for a reliable, highly skilled Fullstack Developer to join your engineering team, or want to discuss a custom architecture project, let's get in touch!
            </p>

            {/* Direct Channel Cards */}
            <div className="space-y-4">
              <a
                href="mailto:guysmolsky@gmail.com"
                onClick={() => playUIFeedback('click')}
                className="magnetic-target flex items-center gap-4 p-5 rounded-2xl glass border border-white/5 transition-all duration-300 hover:border-indigo-500/20 hover:bg-white/2 hover:scale-[1.02] shadow-xl"
                data-cursor-text="Mail Direct"
              >
                <div className="p-3.5 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">Email Address</div>
                  <div className="text-sm font-semibold text-white tracking-wide">guysmolsky@gmail.com</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/guysmolsky"
                target="_blank"
                rel="noreferrer"
                onClick={() => playUIFeedback('click')}
                className="magnetic-target flex items-center gap-4 p-5 rounded-2xl glass border border-white/5 transition-all duration-300 hover:border-cyan-500/20 hover:bg-white/2 hover:scale-[1.02] shadow-xl"
                data-cursor-text="LinkedIn Connect"
              >
                <div className="p-3.5 bg-cyan-500/10 rounded-xl text-cyan-400 shrink-0">
                  <LinkedinIcon size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">LinkedIn Network</div>
                  <div className="text-sm font-semibold text-white tracking-wide">in/guysmolsky</div>
                </div>
              </a>

              <a
                href="https://github.com/GuySmolsky"
                target="_blank"
                rel="noreferrer"
                onClick={() => playUIFeedback('click')}
                className="magnetic-target flex items-center gap-4 p-5 rounded-2xl glass border border-white/5 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/2 hover:scale-[1.02] shadow-xl"
                data-cursor-text="GitHub Profile"
              >
                <div className="p-3.5 bg-emerald-500/10 rounded-xl text-emerald-400 shrink-0">
                  <GithubIcon size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">GitHub Codebase</div>
                  <div className="text-sm font-semibold text-white tracking-wide">github.com/GuySmolsky</div>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form Container (Right 3 Columns) */}
          <div className="lg:col-span-3 glass p-8 rounded-3xl border border-white/5 shadow-2xl relative text-left">
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl bg-white/2 border border-white/5 outline-none font-sans text-sm text-white transition-all duration-300 focus:border-indigo-500/50 focus:bg-indigo-500/1"
                    placeholder="Full Name *"
                  />
                </div>
                <div className="relative group">
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl bg-white/2 border border-white/5 outline-none font-sans text-sm text-white transition-all duration-300 focus:border-indigo-500/50 focus:bg-indigo-500/1"
                    placeholder="Email Address *"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="relative group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-white/2 border border-white/5 outline-none font-sans text-sm text-white transition-all duration-300 focus:border-indigo-500/50 focus:bg-indigo-500/1"
                  placeholder="Subject"
                />
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-white/2 border border-white/5 outline-none font-sans text-sm text-white resize-none transition-all duration-300 focus:border-indigo-500/50 focus:bg-indigo-500/1"
                  placeholder="Your Message *"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => playUIFeedback('hover')}
                className="magnetic-target group relative w-full py-4 rounded-xl bg-indigo-600 text-white font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                data-cursor-text="Send Message"
              >
                <span>Transmit Secure Message</span>
                <Send size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>

            {/* Simulated mailing SMTP console output */}
            {(loading || steps.length > 0) && (
              <div className="mt-8 p-5 rounded-2xl bg-black/60 border border-white/5 font-mono text-[10px] leading-relaxed space-y-1 max-h-[160px] overflow-y-auto custom-scroll text-gray-400">
                <div className="flex items-center gap-2 text-indigo-400 font-bold border-b border-white/5 pb-2 mb-2">
                  <Terminal size={10} />
                  <span className="uppercase tracking-wider">Mail Relay Gateway status</span>
                </div>
                {steps.map((step, idx) => (
                  <div key={idx} className="whitespace-pre-wrap">{step}</div>
                ))}
              </div>
            )}

            {/* Success Popup */}
            {status === 'success' && (
              <div className="mt-6 p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 flex items-center gap-3 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles size={16} />
                <span>Payload successfully transmitted! I will respond promptly.</span>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
