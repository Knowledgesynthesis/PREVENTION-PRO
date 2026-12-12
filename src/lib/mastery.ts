import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';

interface P { answers: Record<string, boolean>; cases: Record<string, boolean>; visited: Record<string, boolean> }

/** 0–1 for a quiz topic: page opened 10%, questions right 60%, cases solved 30% (questions carry it if there are no cases). */
export function topicMastery(id: string, p: P, page = id) {
  const qs = QUESTIONS.filter((q) => q.topic === id);
  const cs = CASES.filter((c) => c.topic === id);
  const q = qs.length ? qs.filter((x) => p.answers[x.id]).length / qs.length : 0;
  const c = cs.length ? cs.filter((x) => p.cases[x.id]).length / cs.length : q;
  return (p.visited[page] ? 0.1 : 0) + q * 0.6 + c * 0.3;
}

export const MASTERY_PAGES: { id: string; page: string; name: string; to: string; hue: number }[] = [
  { id: 'logic', page: 'logic', name: 'How screening works', to: '/learn/logic', hue: 160 },
  { id: 'cancer', page: 'cancer', name: 'Cancer screening', to: '/learn/cancer', hue: 330 },
  { id: 'cardio', page: 'cardio', name: 'Heart and metabolism', to: '/learn/cardio', hue: 0 },
  { id: 'infection', page: 'infection', name: 'Infections', to: '/learn/infection', hue: 200 },
  { id: 'behavior', page: 'behavior', name: 'Behavior and mental health', to: '/learn/behavior', hue: 265 },
  { id: 'aging', page: 'aging', name: 'Bone and aging', to: '/learn/aging', hue: 35 },
  { id: 'vaccines', page: 'vaccines', name: 'Vaccines', to: '/vaccines', hue: 150 },
  { id: 'pregnancy', page: 'pregnancy', name: 'Pregnancy', to: '/pregnancy', hue: 300 },
  { id: 'child', page: 'well-child', name: 'Well-child care', to: '/well-child', hue: 120 },
];
