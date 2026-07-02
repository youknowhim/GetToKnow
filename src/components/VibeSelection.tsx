import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { VIBES } from '../data/music';
import { audioManager } from '../lib/audioManager';

export const VibeSelection = () => {
  const { setVibe, setThemeColor, nextStep } = useAppStore();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (vibeId: string, color: string) => {
    if (selected) return;
    setSelected(vibeId);
    setVibe(vibeId);
    setThemeColor(color);
    
    // Play the physical file directly
    audioManager.play(vibeId);
    
    setTimeout(() => nextStep(), 1500);
  };


  return (
    <motion.div
      className="relative flex min-h-screen flex-col items-center justify-start p-6 pt-20 overflow-hidden"
      initial={{ opacity: 0, filter: 'blur(20px)', scale: 1.04 }}
      animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
      exit={{ opacity: 0, y: -40, filter: 'blur(12px)' }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      {/* Background */}
      <div className="bg-vinyl absolute inset-0" />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.75) 100%)',
        pointerEvents: 'none',
      }} />

      <div className="relative z-10 max-w-4xl w-full text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-4 text-sm font-medium tracking-[0.2em] text-white/40 uppercase"
        >
          Step 1 of 2
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mb-3 text-4xl sm:text-6xl font-light tracking-tight text-white"
          style={{ letterSpacing: '-0.02em' }}
        >
          Choose your vibe
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mb-14 text-white/50 text-lg font-light"
        >
          This sets the music and mood for your entire journey.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl max-h-[60vh] overflow-y-auto pb-8 pr-2 px-2" style={{ scrollbarWidth: 'none' }}>
          {VIBES.map((vibe, index) => {
            const isSelected = selected === vibe.id;
            const isDimmed = selected && !isSelected;
            return (
              <motion.button
                key={vibe.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: isDimmed ? 0.3 : 1, y: 0, scale: isSelected ? 1.06 : 1 }}
                transition={{ delay: 0.8 + index * 0.08, duration: 0.7, ease: 'easeOut' }}
                onClick={() => handleSelect(vibe.id, vibe.color)}
                className="group relative flex h-36 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl text-white interactive"
                style={{
                  background: isSelected
                    ? `linear-gradient(135deg, ${vibe.color}22, ${vibe.color}44)`
                    : 'rgba(255,255,255,0.04)',
                  border: isSelected
                    ? `1px solid ${vibe.color}88`
                    : '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(24px)',
                  boxShadow: isSelected
                    ? `0 0 40px ${vibe.color}44, inset 0 1px 0 rgba(255,255,255,0.15)`
                    : '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                whileHover={!selected ? { scale: 1.04, y: -4 } : {}}
                whileTap={!selected ? { scale: 0.97 } : {}}
              >
                {/* Color pulse on hover/select */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at center, ${vibe.color}20, transparent 70%)` }}
                />
                <span className="relative z-10 text-lg sm:text-xl font-medium text-white/90 tracking-wide text-center break-words w-full px-2">{vibe.title}</span>
                <span className="relative z-10 text-xs text-white/50 tracking-wider uppercase text-center mt-1 break-words w-full px-2">{vibe.subtitle}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="h-20 mt-12 flex items-center justify-center">
          <AnimatePresence>
            {selected && (
              <motion.p
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xl font-light italic text-white/70"
              >
                Excellent choice. Let's continue... ✨
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
