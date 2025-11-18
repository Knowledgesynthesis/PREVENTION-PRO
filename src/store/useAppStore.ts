import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Theme, UserProgress, AppSettings } from '@/types';

interface AppState {
  // Theme
  theme: Theme;
  setTheme: (theme: Theme) => void;

  // Settings
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;

  // User Progress
  progress: UserProgress;
  markScreeningCompleted: (screeningId: string) => void;
  markVaccineCompleted: (vaccineId: string) => void;
  markCounselingCompleted: (counselingId: string) => void;
  markPrenatalCompleted: (prenatalId: string) => void;
  markCaseCompleted: (caseId: string) => void;
  recordAssessmentScore: (questionId: string, correct: boolean) => void;

  // Reset
  resetProgress: () => void;
}

const defaultProgress: UserProgress = {
  screeningsCompleted: [],
  vaccinesCompleted: [],
  counselingCompleted: [],
  prenatalCompleted: [],
  casesCompleted: [],
  assessmentScores: [],
  lastAccessed: Date.now(),
};

const defaultSettings: AppSettings = {
  theme: 'dark',
  notifications: true,
  offlineMode: true,
  fontSize: 'medium',
  accessibilityMode: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      settings: defaultSettings,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      progress: defaultProgress,

      markScreeningCompleted: (screeningId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            screeningsCompleted: state.progress.screeningsCompleted.includes(screeningId)
              ? state.progress.screeningsCompleted
              : [...state.progress.screeningsCompleted, screeningId],
            lastAccessed: Date.now(),
          },
        })),

      markVaccineCompleted: (vaccineId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            vaccinesCompleted: state.progress.vaccinesCompleted.includes(vaccineId)
              ? state.progress.vaccinesCompleted
              : [...state.progress.vaccinesCompleted, vaccineId],
            lastAccessed: Date.now(),
          },
        })),

      markCounselingCompleted: (counselingId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            counselingCompleted: state.progress.counselingCompleted.includes(counselingId)
              ? state.progress.counselingCompleted
              : [...state.progress.counselingCompleted, counselingId],
            lastAccessed: Date.now(),
          },
        })),

      markPrenatalCompleted: (prenatalId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            prenatalCompleted: state.progress.prenatalCompleted.includes(prenatalId)
              ? state.progress.prenatalCompleted
              : [...state.progress.prenatalCompleted, prenatalId],
            lastAccessed: Date.now(),
          },
        })),

      markCaseCompleted: (caseId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            casesCompleted: state.progress.casesCompleted.includes(caseId)
              ? state.progress.casesCompleted
              : [...state.progress.casesCompleted, caseId],
            lastAccessed: Date.now(),
          },
        })),

      recordAssessmentScore: (questionId, correct) =>
        set((state) => ({
          progress: {
            ...state.progress,
            assessmentScores: [
              ...state.progress.assessmentScores,
              {
                questionId,
                correct,
                timestamp: Date.now(),
              },
            ],
            lastAccessed: Date.now(),
          },
        })),

      resetProgress: () =>
        set({
          progress: defaultProgress,
        }),
    }),
    {
      name: 'prevention-pro-storage',
    }
  )
);
