import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { audioManager } from '../lib/audioManager';

export const AudioPlayer = () => {
  const { vibe } = useAppStore();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Only show control and sync state if vibe is selected
    if (vibe) {
      setIsPlaying(audioManager.isPlaying());
    }
  }, [vibe]);

  if (!vibe) return null;

  const toggle = () => {
    setIsPlaying(audioManager.toggle());
  };

  return (
    <div className="absolute top-8 right-8 z-50 flex items-center gap-4">
      {/* Equalizer animation */}
      <div className="flex items-end gap-[3px] h-4 opacity-70">
        {[0.8, 1.2, 0.9, 1.1].map((duration, i) => (
          <motion.div
            key={i}
            className="w-[3px] bg-white rounded-full"
            initial={{ height: '3px' }}
            animate={{ height: isPlaying ? ['4px', '16px', '4px'] : '3px' }}
            transition={{
              repeat: Infinity,
              duration: duration,
              ease: 'easeInOut',
              times: [0, 0.5, 1]
            }}
          />
        ))}
      </div>

      <button
        onClick={toggle}
        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/70 hover:text-white hover:bg-white/20 transition-all interactive"
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
    </div>
  );
};
