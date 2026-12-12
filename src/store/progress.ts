import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Profile } from '@/content/types';
import type { View } from '@/content/vaccines';
import { DEFAULT_PROFILE } from '@/lib/engine';

interface ProgressState {
  /** question id → true if the last answer was right */
  answers: Record<string, boolean>;
  /** case id → solved */
  cases: Record<string, boolean>;
  /** page or topic id → opened */
  visited: Record<string, boolean>;
  /** tool id → used */
  used: Record<string, boolean>;
  /** flashcard id → known */
  known: Record<string, boolean>;
  dark: boolean;
  profile: Profile;
  view: View;
  answer: (id: string, ok: boolean) => void;
  finishCase: (id: string) => void;
  visit: (id: string) => void;
  use: (id: string) => void;
  setKnown: (id: string, v: boolean) => void;
  toggleDark: () => void;
  setProfile: (p: Partial<Profile>) => void;
  resetProfile: () => void;
  setView: (v: View) => void;
  reset: () => void;
}

const empty = { answers: {}, cases: {}, visited: {}, used: {}, known: {} };

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty,
      dark: typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches,
      profile: DEFAULT_PROFILE,
      view: 'cdc',
      answer: (id, ok) => set((s) => ({ answers: { ...s.answers, [id]: ok } })),
      finishCase: (id) => set((s) => ({ cases: { ...s.cases, [id]: true } })),
      visit: (id) => set((s) => (s.visited[id] ? s : { visited: { ...s.visited, [id]: true } })),
      use: (id) => set((s) => (s.used[id] ? s : { used: { ...s.used, [id]: true } })),
      setKnown: (id, v) => set((s) => ({ known: { ...s.known, [id]: v } })),
      toggleDark: () => set((s) => ({ dark: !s.dark })),
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      resetProfile: () => set({ profile: DEFAULT_PROFILE }),
      setView: (view) => set({ view }),
      reset: () => set({ ...empty, profile: DEFAULT_PROFILE }),
    }),
    {
      name: 'prevention-pro-v2',
      version: 2,
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<ProgressState>;
        return { ...current, ...p, profile: { ...DEFAULT_PROFILE, ...(p.profile ?? {}) } };
      },
    },
  ),
);
