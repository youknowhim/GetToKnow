import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAppStore } from './store/useAppStore';

import { BackgroundRenderer } from './components/BackgroundRenderer';
import { AudioPlayer } from './components/AudioPlayer';
import { LandingPage } from './components/LandingPage';
import { VibeSelection } from './components/VibeSelection';
import { QuestionEngine } from './components/QuestionEngine';
import { EndingPage } from './components/EndingPage';
import { QUESTIONS } from './data/questions';

function App() {
  const { currentStep, themeColor } = useAppStore();
  const totalQ = QUESTIONS.length;

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', themeColor);
  }, [themeColor]);

  const isLanding      = currentStep === 0;
  const isVibeSelect   = currentStep === 1;
  const isQuestion     = currentStep >= 2 && currentStep <= totalQ + 1;
  const isEnding       = currentStep > totalQ + 1;

  let globalTheme = 'landing';
  if (isVibeSelect) {
    globalTheme = 'vinyl';
  } else if (isQuestion) {
    globalTheme = useAppStore.getState().isReacting ? 'black' : QUESTIONS[currentStep - 2].backgroundTheme;
  } else if (isEnding) {
    globalTheme = useAppStore.getState().vibe || 'cosmic';
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      <div className="noise-bg" aria-hidden="true" />
      <BackgroundRenderer theme={globalTheme} />
      <AudioPlayer />

      <AnimatePresence mode="wait">
        {isLanding    && <LandingPage    key="landing"   />}
        {isVibeSelect && <VibeSelection  key="vibe"      />}
        {isQuestion   && <QuestionEngine key={`q-${currentStep}`} />}
        {isEnding     && <EndingPage     key="ending"    />}
      </AnimatePresence>
    </div>
  );
}

export default App;
