import type { Topic } from './types';

export const TOPICS: Topic[] = [
  {
    id: 'logic', name: 'How screening works', short: 'Logic', hue: 160, icon: 'Sigma', domains: [], tools: ['grades', 'testmath'],
    oneLiner: 'Grades, test math and the biases that make screening look better than it is.',
    bigIdeas: [
      'A grade says how sure we are and how big the net benefit is. A and B: offer. C: offer selectively. D: discourage. I: unknown.',
      'The same test gives far more false positives when the disease is rare. Prevalence drives the positive predictive value.',
      'Longer survival after screening can be an illusion: lead time, length bias and overdiagnosis all inflate it. Trials that count deaths are what convince.',
    ],
  },
  {
    id: 'cancer', name: 'Cancer screening', short: 'Cancer', hue: 330, icon: 'Ribbon', domains: ['cancer'], tools: ['cervical', 'crc', 'lung'],
    oneLiner: 'Breast at 40, colorectal at 45, lung by pack-years, cervix by age and test.',
    bigIdeas: [
      'Start ages moved earlier: breast to 40 (2024), colorectal to 45 (2021), lung to 50 with 20 pack-years (2021).',
      'Stopping is part of the rule: cervical after 65 with adequate history, PSA at 70, lung once 15 years smoke-free.',
      'Family history and high-risk genetics take patients off the average-risk path.',
    ],
  },
  {
    id: 'cardio', name: 'Heart and metabolism', short: 'Cardio', hue: 0, icon: 'HeartPulse', domains: ['cardio'], tools: ['bp', 'statin', 'glucose'],
    oneLiner: 'Blood pressure for all, statins by risk, glucose from 35, aspirin rarely.',
    bigIdeas: [
      'Confirm high office BP at home before labeling hypertension.',
      'Statin decisions run on 10-year risk. USPSTF uses the Pooled Cohort Equations; ACC/AHA 2026 uses PREVENT, which reads lower.',
      'Aspirin for primary prevention is now a narrow, individual choice at 40–59 and a D from 60.',
    ],
  },
  {
    id: 'infection', name: 'Infections', short: 'Infections', hue: 200, icon: 'Bug', domains: ['infection'], tools: ['prep'],
    oneLiner: 'HIV and hepatitis C once for nearly everyone, hepatitis B with the triple panel, STIs by age and risk, PrEP for those at risk.',
    bigIdeas: [
      'One-time tests for nearly all adults: HIV (15–65), hepatitis C (18–79), hepatitis B triple panel (CDC).',
      'Pregnancy resets the clock: HIV, syphilis, HBsAg and HCV in every pregnancy.',
      'PrEP now comes as a daily pill, an injection every 2 months or an injection every 6 months.',
    ],
  },
  {
    id: 'behavior', name: 'Behavior and mental health', short: 'Behavior', hue: 265, icon: 'Brain', domains: ['behavior'], tools: ['auditc', 'tobacco'],
    oneLiner: 'Screen for depression and anxiety, ask about alcohol, drugs and tobacco, and treat tobacco with medicine.',
    bigIdeas: [
      'Depression screening is B from 12; anxiety screening is B from 8 to 64.',
      'Alcohol: AUDIT-C (≥4 men, ≥3 women) or one question, then brief counseling.',
      'Tobacco: varenicline beats the patch (ATS 2020); combination NRT is the other first-line choice.',
    ],
  },
  {
    id: 'aging', name: 'Bone and aging', short: 'Aging', hue: 35, icon: 'PersonStanding', domains: ['aging'], tools: ['bone', 'falls'],
    oneLiner: 'DXA for women from 65, exercise to prevent falls, and no vitamin D or calcium for prevention.',
    bigIdeas: [
      'Women under 65 need a risk factor and a high risk-tool score before DXA.',
      'Three questions find fall risk; exercise is what works (B).',
      'Vitamin D and calcium do not prevent fractures or falls in community-dwelling adults (D).',
    ],
  },
];

export const TOPIC: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

/** Every area that has questions or cases: the six topics plus the three timeline pages. */
export const AREAS: Record<string, { name: string; short: string; hue: number; icon: string; to: string }> = {
  ...Object.fromEntries(TOPICS.map((t) => [t.id, { name: t.name, short: t.short, hue: t.hue, icon: t.icon, to: `/learn/${t.id}` }])),
  vaccines: { name: 'Vaccines', short: 'Vaccines', hue: 150, icon: 'Syringe', to: '/vaccines' },
  pregnancy: { name: 'Pregnancy', short: 'Pregnancy', hue: 300, icon: 'Baby', to: '/pregnancy' },
  child: { name: 'Well-child care', short: 'Children', hue: 120, icon: 'Smile', to: '/well-child' },
};

export const QUIZ_TOPICS: Record<string, string> = Object.fromEntries(Object.entries(AREAS).map(([k, v]) => [k, v.name]));
