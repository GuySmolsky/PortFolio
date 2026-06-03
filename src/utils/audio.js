let isMuted = true; // Disabled by default, following browser policies and user comfort
let cachedCtx = null;

export const toggleMute = () => {
  isMuted = !isMuted;
  return isMuted;
};

export const getMutedStatus = () => {
  return isMuted;
};

export const playUIFeedback = (type = 'click') => {
  if (isMuted) return;

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    if (!cachedCtx) {
      cachedCtx = new AudioContextClass();
    }
    
    const ctx = cachedCtx;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click') {
      // Futuristic subtle high-frequency tick
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'success') {
      // Elegant high-tech chord chime
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'hover') {
      // Ultra soft low-passed mechanical cursor tap
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.02);
      
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      
      osc.start(now);
      osc.stop(now + 0.03);
    } else if (type === 'terminal') {
      // Quick retro-computer key click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      
      osc.start(now);
      osc.stop(now + 0.03);
    }
  } catch (err) {
    console.warn("AudioContext block: ", err);
  }
};
