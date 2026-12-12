// Content model. Every clinical statement in /content carries source ids (see sources.ts).

export type SourceId = string;

export interface Source {
  id: SourceId;
  label: string;
  year: number;
  url: string;
  /** how it was checked, or why it was only read in summary */
  note?: string;
}

/** USPSTF letter grades, plus "Rec" for a recommendation from another body (CDC, ACOG, AAP, ADA, ACC/AHA). */
export type Grade = 'A' | 'B' | 'C' | 'D' | 'I' | 'Rec';

export type Domain = 'cancer' | 'cardio' | 'infection' | 'behavior' | 'aging' | 'pregnancy' | 'child';

export type Sex = 'F' | 'M';

/** A band on the lifespan map: ages [from, to] inclusive, with the grade that applies. */
export interface Band {
  from: number;
  to: number;
  grade: Grade;
  /** short label on the bar, e.g. "every 2 y" */
  label: string;
  /** who this band covers if narrower than everyone of that sex and age */
  only?: string;
}

/** Patient profile used by the planner. */
export interface Profile {
  age: number;
  sex: Sex;
  pregnant: boolean;
  smoke: 'never' | 'current' | 'former';
  packYears: number;
  quitYears: number;
  bmi: number;
  asian: boolean;
  sexActive: boolean;
  /** HIV PrEP indication (partner with HIV, recent bacterial STI, inconsistent condoms, injection drug use) */
  hivRisk: boolean;
  /** born where HBV prevalence ≥2%, injection drug use, MSM, HIV, household or sex contact with HBV */
  hbvRisk: boolean;
  /** dyslipidemia, diabetes, hypertension or smoking */
  cvdRisk: boolean;
  /** 10-year ASCVD risk from the Pooled Cohort Equations, % */
  pce: number;
  /** postmenopausal woman under 65 with a risk factor for fracture */
  boneRisk: boolean;
  /** first-degree relative with colorectal cancer */
  famCRC: 'none' | 'one60plus' | 'oneUnder60' | 'two';
  /** fell in the past year, feels unsteady, or worries about falling */
  fallRisk: boolean;
  immuno: boolean;
  /** chronic heart, lung, kidney, liver disease, diabetes, or other condition that raises risk from RSV/pneumococcus */
  chronic: boolean;
  /** prior hysterectomy with cervix removed, and no history of CIN2+ */
  hyst: boolean;
}

export type Level = 'do' | 'discuss' | 'avoid' | 'info';

export interface Verdict {
  level: Level;
  /** one line: what to do, with interval */
  what: string;
  /** why this person qualifies */
  why: string;
}

export interface Rec {
  id: string;
  name: string;
  domain: Domain;
  org: string;
  grade: Grade;
  /** year of the statement in force */
  year: number;
  /** who, in one line */
  who: string;
  /** what to do, with interval */
  what: string;
  /** shown when this item is a draft or has an update pending */
  status?: string;
  sex?: Sex;
  bands?: Band[];
  /** what trips people up */
  traps?: string[];
  /** planner rule; return null when it does not apply */
  check?: (p: Profile) => Verdict | null;
  src: SourceId[];
}

export interface Question {
  id: string;
  topic: string;
  stem: string;
  choices: string[];
  answer: number;
  why: string;
  src: SourceId[];
}

export interface CaseStep {
  prompt: string;
  data?: { label: string; value: string; flag?: 'high' | 'low' }[];
  choices: { text: string; correct?: boolean; feedback: string }[];
}

export interface CaseFile {
  id: string;
  topic: string;
  title: string;
  patient: string;
  steps: CaseStep[];
  takeaway: string;
  src: SourceId[];
}

export interface Topic {
  id: string;
  name: string;
  short: string;
  hue: number;
  icon: string;
  oneLiner: string;
  bigIdeas: string[];
  /** rec domains shown on this topic page */
  domains: Domain[];
  /** tool keys rendered on the page */
  tools: string[];
}
