import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Send, RotateCcw, Sparkles } from 'lucide-react';

const generateSummary = (answers: Record<string, string | string[]>): string => {
  const traits: string[] = [];

  if (answers['morning-night'] === 'night') traits.push('a night person with a rich inner world');
  else if (answers['morning-night'] === 'morning') traits.push('someone who embraces new beginnings');

  if (answers['personality'] === 'introvert') traits.push('thoughtful and self-aware');
  else if (answers['personality'] === 'extrovert') traits.push('radiantly social');
  else if (answers['personality'] === 'ambivert') traits.push('beautifully balanced');

  if (answers['goal'] === 'peace') traits.push('someone who values depth over noise');
  else if (answers['goal'] === 'travel') traits.push('a soul hungry for experiences');
  else if (answers['goal'] === 'impact') traits.push('someone who wants to leave a mark');

  if (answers['escape'] === 'mountains') traits.push('drawn to quiet places');
  else if (answers['escape'] === 'beach') traits.push('someone who finds peace in open horizons');

  if (answers['weather'] === 'rain') traits.push('a rare pluviophile');
  else if (answers['weather'] === 'winter') traits.push('someone who loves warmth in the cold');

  const fallback = 'someone genuinely interesting, with layers worth knowing.';
  const base = traits.length >= 2
    ? traits.slice(0, 3).join(', ') + '.'
    : fallback;

  return `From everything you shared, you seem like ${base}\n\nIt was genuinely fun building this.\nHope it made you smile, even just a little.`;
};

const getPersonalityLabel = (answers: Record<string, string | string[]>): string => {
  if (answers['personality'] === 'introvert' && answers['morning-night'] === 'night') return 'Midnight Thinker';
  if (answers['personality'] === 'extrovert' && answers['morning-night'] === 'morning') return 'Golden Hour Soul';
  if (answers['goal'] === 'peace') return 'Quiet Dreamer';
  if (answers['goal'] === 'travel') return 'Wandering Spirit';
  if (answers['spirituality'] === 'spiritual') return 'Cosmic Wanderer';
  if (answers['spirituality'] === 'atheist') return 'Rational Dreamer';
  return 'Beautiful Chaos';
};

const VibeCard = ({ answers, onClose }: { answers: Record<string, string | string[]>; onClose: () => void }) => {
  const label = getPersonalityLabel(answers);
  const gradients: Record<string, string> = {
    food: 'biryani' === answers['food'] ? '#f59e0b, #dc2626' : '#f97316, #ea580c',
    romance: answers['relationship'] === 'single' ? '#ec4899, #a855f7' : '#f43f5e, #e11d48',
  };

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0, rotateY: 90, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 70, damping: 16 }}
      style={{ perspective: 1200 }}
      className="w-full max-w-sm"
    >
      <div
        className="relative overflow-hidden rounded-[2.5rem] p-8"
        style={{
          background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        {/* Glowing orb */}
        <div style={{
          position: 'absolute', top: -60, right: -60,
          width: 200, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.4), transparent 70%)',
          filter: 'blur(20px)',
          animation: 'pulse-glow 4s ease-in-out infinite',
        }} />

        <div className="relative z-10">
          <div className="mb-6">
            <Sparkles className="w-6 h-6 text-purple-400 mb-3" />
            <p className="text-xs font-bold tracking-[0.25em] text-white/40 uppercase mb-1">Raaginya's 2026</p>
            <h3 className="text-3xl font-light text-white" style={{ letterSpacing: '-0.02em' }}>{label}</h3>
          </div>

          <div className="space-y-5 mb-8">
            {[
              { label: 'Comfort',       value: String(answers['food'] || '–')       },
              { label: 'Energy',        value: String(answers['morning-night'] || '–') },
              { label: 'Vibe',          value: String(answers['music-genre'] || '–')   },
              { label: 'Dream',         value: String(answers['travel'] || '–')         },
              { label: 'Soul',          value: String(answers['goal'] || '–')             },
              { label: 'Relationship',  value: String(answers['relationship'] || '–')    },
            ].map((item) => (
              <div key={item.label} className="flex items-baseline justify-between border-b border-white/6 pb-3">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-white/35">{item.label}</span>
                <span className="text-sm font-medium text-white/90 capitalize">{item.value.replace(/-/g, ' ')}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs text-white/30 italic">Curated by Pallav</p>
            <button
              onClick={onClose}
              className="text-xs font-medium text-white/50 hover:text-white transition-colors interactive"
            >
              Close ✕
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const EndingPage = () => {
  const { answers, reset } = useAppStore();
  const [showCard, setShowCard] = useState(false);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const summary = generateSummary(answers);

  useEffect(() => {
    const sendData = async () => {
      setSendState('sending');
      try {
        // Prepare the template parameters
        const templateParams = {
          to_email: 'pallav191913@gmail.com',
          name: 'Raaginya', // required if {{name}} is in your EmailJS template
          email: 'pallav191913@gmail.com', // required if {{email}} is in your "Reply To" field
          message: JSON.stringify(answers, null, 2),
        };
        // Replace these with your actual EmailJS IDs
        await emailjs.send('service_qm3yzac', 'template_a5bqa8g', templateParams, 'xaj69xQJo-nwUqG-G');
        
        console.log('📬 Auto-sending responses...', templateParams);
        await new Promise((r) => setTimeout(r, 1500)); // Simulated delay until keys are added
        setSendState('sent');
      } catch (err) {
        console.error('Email send failed:', err);
        setSendState('idle');
      }
    };

    sendData();
  }, [answers]);

  const handleSend = () => {
    // Manual send is disabled, it happens automatically now
  };

  const buttonBase: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: '8px',
    padding: '12px 24px', borderRadius: '100px',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.1)',
    backdropFilter: 'blur(20px)',
    color: 'white', fontSize: '14px', fontWeight: 500,
    transition: 'all 0.3s ease',
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background */}
      <div className="bg-stars absolute inset-0" />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at top, rgba(99,102,241,0.15), transparent 60%), radial-gradient(ellipse at bottom, rgba(168,85,247,0.1), transparent 60%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
        pointerEvents: 'none',
      }} />

      <AnimatePresence mode="wait">
        {!showCard ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-xl w-full text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}
              className="text-5xl mb-8"
            >
              ✨
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-8 text-4xl sm:text-5xl font-light text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              Thanks, Raaginya.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="mb-12 space-y-4 text-lg font-light text-white/60 leading-relaxed"
            >
              {summary.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              <p className="text-white/80 italic pt-2">— Pallav</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <motion.button
                style={buttonBase}
                onClick={() => setShowCard(true)}
                whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.96 }}
              >
                <Sparkles className="w-4 h-4" /> View Vibe Card
              </motion.button>

              <motion.button
                style={{
                  ...buttonBase,
                  opacity: sendState === 'idle' ? 1 : 0.7,
                }}
                onClick={handleSend}
                disabled={sendState !== 'idle'}
                whileHover={sendState === 'idle' ? { scale: 1.04, background: 'rgba(255,255,255,0.1)' } : {}}
                whileTap={sendState === 'idle' ? { scale: 0.96 } : {}}
              >
                <Send className="w-4 h-4" />
                {sendState === 'idle' ? 'Send Responses' : sendState === 'sending' ? 'Sending...' : 'Sent! 🎉'}
              </motion.button>

              <motion.button
                style={buttonBase}
                onClick={reset}
                whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.96 }}
              >
                <RotateCcw className="w-4 h-4" /> Restart
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 w-full flex justify-center"
          >
            <VibeCard answers={answers} onClose={() => setShowCard(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
