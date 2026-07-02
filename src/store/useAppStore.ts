import { create } from 'zustand';

interface AppState {
  currentStep: number;
  answers: Record<string, string | string[]>;
  vibe: string | null;
  themeColor: string;
  audioPlaying: boolean;
  isReacting: boolean;
  setIsReacting: (val: boolean) => void;
  setAnswer: (questionId: string, answer: string | string[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  setVibe: (vibe: string) => void;
  setThemeColor: (color: string) => void;
  toggleAudio: () => void;
  reset: () => void;
}

const initialState = {
  currentStep: 0,
  answers: {},
  vibe: null,
  themeColor: '#ffffff', // default neutral
  audioPlaying: false,
  isReacting: false,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,
  setAnswer: (questionId, answer) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: answer },
    })),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () => set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
  setVibe: (vibe) => set({ vibe }),
  setThemeColor: (themeColor) => set({ themeColor }),
  setIsReacting: (isReacting) => set({ isReacting }),
  toggleAudio: () => set((state) => ({ audioPlaying: !state.audioPlaying })),
  reset: () => set(initialState),
}));
