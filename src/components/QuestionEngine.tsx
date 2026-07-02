import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { QUESTIONS } from '../data/questions';
import { bgMap } from './BackgroundRenderer';

export const QuestionEngine = () => {
  const { currentStep, nextStep, prevStep, setAnswer, setVibe, setIsReacting } = useAppStore();
  const [showReaction, setShowReaction] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [textValue, setTextValue] = useState('');
  const [otherMode, setOtherMode] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const questionIndex = currentStep - 2;
  const question = QUESTIONS[questionIndex];
  const totalQ = QUESTIONS.length;

  useEffect(() => {
    setShowReaction(null);
    setIsReacting(false);
    setSelectedId(null);
    setTextValue('');
    setOtherMode(false);
    if (question?.type === 'text') {
      setTimeout(() => inputRef.current?.focus(), 700);
    }
  }, [questionIndex]);

  // Auto-focus "other" input when it opens
  useEffect(() => {
    if (otherMode) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [otherMode]);

  if (!question) return null;

  const progressPercent = (questionIndex / totalQ) * 100;

  const triggerReaction = (reaction: string, answer: string) => {
    setAnswer(question.id, answer);
    setShowReaction(reaction);
    setIsReacting(true);
    
    // PRELOAD the next question's background image in the browser cache
    // so it renders instantly (parallelly) when nextStep() fires
    const nextQuestion = QUESTIONS[questionIndex + 1];
    if (nextQuestion && bgMap[nextQuestion.backgroundTheme]) {
      const img = new Image();
      img.src = bgMap[nextQuestion.backgroundTheme];
    }
    
    setTimeout(() => nextStep(), 2600);
  };

  const handleOption = (optionId: string, reaction: string) => {
    if (selectedId) return;

    // "Other" opens an inline text input instead of advancing
    if (optionId === 'other') {
      setSelectedId('other');
      setOtherMode(true);
      return;
    }

    setSelectedId(optionId);
    triggerReaction(reaction, optionId);
  };

  const handleOtherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textValue.trim();
    if (!trimmed) return;
    triggerReaction('A truly unique perspective. I love that. ✨', trimmed);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textValue.trim();
    if (!trimmed || showReaction) return;
    const reactions = [
      'Love that ✨', 'So honest. Rare.', 'That\'s beautiful.',
      'Deep thoughts.', 'This says a lot about you.',
      'Genuinely didn\'t expect that.', 'You\'re interesting 🌸',
      'That stayed with me.', 'Beautifully put.',
    ];
    const r = reactions[Math.floor((trimmed.length * 7) % reactions.length)];
    triggerReaction(r, trimmed);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* Top progress bar */}
      <div className="absolute top-0 left-0 right-0 z-30">
        <motion.div
          className="h-[2px] bg-white/65"
          style={{ boxShadow: '0 0 8px rgba(255,255,255,0.5)' }}
          initial={{ width: `${Math.max(0, (questionIndex - 1) / totalQ) * 100}%` }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      {/* Step counter */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30">
        <motion.span
          key={questionIndex}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-medium tracking-[0.25em] text-white/30 uppercase select-none"
        >
          {questionIndex + 1} / {totalQ}
        </motion.span>
      </div>

      {/* Bottom controls: Back & Change Vibe */}
      <div className="absolute bottom-8 left-8 z-30">
        <button
          onClick={prevStep}
          className="flex items-center gap-2 text-xs font-medium tracking-widest text-white/40 hover:text-white transition-colors uppercase"
        >
          <ArrowLeft size={14} /> Back
        </button>
      </div>
      
      <div className="absolute bottom-8 right-8 z-30">
        <button
          onClick={() => {
            // Jump back to vibe selection (step 1)
            useAppStore.setState({ currentStep: 1 });
          }}
          className="flex items-center gap-2 text-xs font-medium tracking-widest text-white/40 hover:text-white transition-colors uppercase"
        >
          <Sparkles size={14} /> Change Vibe
        </button>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center min-h-screen justify-center">
        <AnimatePresence mode="wait">

          {/* ── REACTION SCREEN ─────────────────── */}
          {showReaction && (
            <motion.div
              key={`r-${questionIndex}`}
              initial={{ opacity: 0, scale: 0.88, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.06, filter: 'blur(16px)' }}
              transition={{ type: 'spring', stiffness: 80, damping: 18 }}
              className="flex flex-col items-center justify-center text-center"
            >
              <p
                className="text-4xl sm:text-6xl font-light italic text-white leading-tight"
                style={{ letterSpacing: '-0.01em', textShadow: '0 0 60px rgba(255,255,255,0.2)' }}
              >
                {showReaction}
              </p>
            </motion.div>
          )}

          {/* ── QUESTION SCREEN ─────────────────── */}
          {!showReaction && (
            <motion.div
              key={`q-${questionIndex}`}
              initial={{ opacity: 0, y: 40, filter: 'blur(16px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full flex flex-col items-center text-center"
            >
              {/* Question Title */}
              <h2
                className="mb-2 text-4xl sm:text-6xl font-light text-white leading-tight"
                style={{ letterSpacing: '-0.02em' }}
              >
                {question.title}
              </h2>
              {question.subtitle && (
                <p className="mb-10 text-lg font-light text-white/50 italic">
                  {question.subtitle}
                </p>
              )}
              {!question.subtitle && <div className="mb-10" />}

              {/* ── CHOICE OPTIONS ────────────────── */}
              {question.type === 'choice' && question.options && !otherMode && (
                <div className={`grid gap-3 w-full ${
                  question.options.length <= 2
                    ? 'grid-cols-2 max-w-lg'
                    : question.options.length <= 4
                    ? 'grid-cols-2 max-w-xl'
                    : 'grid-cols-2 sm:grid-cols-3 max-w-2xl'
                }`}>
                  {question.options.map((opt, i) => {
                    const isSelected = selectedId === opt.id;
                    const isDimmed = selectedId && !isSelected;
                    const isOther = opt.id === 'other';
                    return (
                      <motion.button
                        key={opt.id}
                        initial={{ opacity: 0, y: 18, scale: 0.96 }}
                        animate={{
                          opacity: isDimmed ? 0.28 : 1,
                          y: 0, scale: isSelected ? 1.04 : 1,
                        }}
                        transition={{ delay: i * 0.07 + 0.25, duration: 0.55, ease: 'easeOut' }}
                        onClick={() => handleOption(opt.id, opt.reaction)}
                        className="group relative flex items-center justify-center overflow-hidden rounded-2xl py-5 px-6 text-lg font-medium text-white"
                        style={{
                          background: isSelected
                            ? 'rgba(255,255,255,0.16)'
                            : isOther
                            ? 'rgba(255,255,255,0.03)'
                            : 'rgba(255,255,255,0.06)',
                          border: isSelected
                            ? '1px solid rgba(255,255,255,0.40)'
                            : '1px solid rgba(255,255,255,0.09)',
                          backdropFilter: 'blur(24px)',
                          boxShadow: isSelected
                            ? '0 0 30px rgba(255,255,255,0.10), inset 0 1px 0 rgba(255,255,255,0.20)'
                            : 'inset 0 1px 0 rgba(255,255,255,0.06)',
                          transition: 'all 0.30s cubic-bezier(0.16, 1, 0.3, 1)',
                          cursor: 'none',
                          fontStyle: isOther ? 'italic' : 'normal',
                          opacity: isDimmed ? 0.28 : 1,
                        }}
                        whileHover={!selectedId ? { scale: 1.03, y: -2 } : {}}
                        whileTap={!selectedId ? { scale: 0.97 } : {}}
                      >
                        {/* Hover shimmer */}
                        <span
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                          style={{
                            background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
                          }}
                        />
                        <span className="relative z-10">{opt.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* ── OTHER: INLINE TEXT MODE ─────────── */}
              {question.type === 'choice' && otherMode && (
                <motion.form
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  onSubmit={handleOtherSubmit}
                  className="w-full max-w-xl"
                >
                  <p className="text-white/40 text-sm font-medium tracking-widest uppercase mb-6">
                    Tell me yours
                  </p>
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={textValue}
                      onChange={(e) => setTextValue(e.target.value)}
                      placeholder="Type your answer..."
                      className="w-full text-2xl font-light text-white placeholder:text-white/20 bg-transparent border-0 border-b-2 border-white/20 pb-4 pt-2 focus:outline-none focus:border-white/50 transition-colors duration-300"
                      style={{ caretColor: 'white' }}
                    />
                    <AnimatePresence>
                      {textValue.trim().length > 0 && (
                        <motion.button
                          type="submit"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="absolute right-0 bottom-3 flex items-center gap-1 text-sm text-white/50 hover:text-white transition-colors"
                          style={{ cursor: 'none' }}
                          whileHover={{ x: 3 }}
                        >
                          Continue <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                  <p className="mt-4 text-xs text-white/20 tracking-wide">Press Enter to continue</p>
                </motion.form>
              )}

              {/* ── TEXT INPUT QUESTIONS ─────────────── */}
              {question.type === 'text' && (
                <form onSubmit={handleTextSubmit} className="w-full max-w-xl">
                  <div className="relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={textValue}
                      onChange={(e) => setTextValue(e.target.value)}
                      placeholder={question.placeholder || 'Type here...'}
                      className="w-full text-2xl font-light text-white placeholder:text-white/20 bg-transparent border-0 border-b-2 border-white/20 pb-4 pt-2 focus:outline-none focus:border-white/50 transition-colors duration-300"
                      style={{ caretColor: 'white' }}
                    />
                    <AnimatePresence>
                      {textValue.trim().length > 0 && (
                        <motion.button
                          type="submit"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="absolute right-0 bottom-3 flex items-center gap-1 text-sm text-white/50 hover:text-white transition-colors"
                          style={{ cursor: 'none' }}
                          whileHover={{ x: 3 }}
                        >
                          Continue <ArrowRight className="w-4 h-4" />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                  <p className="mt-4 text-xs text-white/20 tracking-wide">Press Enter to continue</p>
                </form>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
