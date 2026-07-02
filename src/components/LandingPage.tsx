import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export const LandingPage = () => {
  const { nextStep } = useAppStore();

  const lines = [
    'I thought normal chatting is a little boring...',
    'So I built something',
    "It'll only take around two minutes.",
  ];

  return (
    <motion.div
      className="relative flex min-h-screen flex-col items-center justify-center p-6 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(16px)' as string }}
      transition={{ duration: 0.9 }}
    >

      {/* Floating orbs */}
      <div style={{
        position: 'absolute', width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)',
        top: '10%', left: '5%', filter: 'blur(40px)',
        animation: 'morph-blob 12s ease-in-out infinite alternate',
      }} />
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,85,247,0.12), transparent 70%)',
        bottom: '5%', right: '5%', filter: 'blur(40px)',
        animation: 'morph-blob 9s ease-in-out infinite alternate-reverse',
        animationDelay: '3s',
      }} />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-2xl w-full text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-5xl sm:text-7xl font-light tracking-tight text-white mb-12 leading-none"
          style={{ letterSpacing: '-0.02em' }}
        >
          Hey Raaginya 👋
        </motion.h1>

        <div className="space-y-5 mb-16">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.8, duration: 0.9 }}
              className="text-xl sm:text-2xl font-light text-white/60"
            >
              {line}
            </motion.p>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.0, duration: 0.9 }}
            className="text-xl sm:text-2xl font-light text-white/80 italic pt-4"
          >
            Hope you enjoy it. &nbsp;&mdash; Pallav
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 5.0, duration: 0.9 }}
          className="flex justify-center"
        >
          <motion.button
            onClick={nextStep}
            className="group relative flex items-center gap-3 rounded-full px-8 py-4 text-lg font-medium text-white overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(20px)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="relative z-10">Begin Journey</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};
