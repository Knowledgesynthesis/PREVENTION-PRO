import type { Profile, Verdict } from '@/content/types';
import { RECS } from '@/content/recs';

// ───────── Screening test math
export interface TestMath { tp: number; fp: number; fn: number; tn: number; ppv: number; npv: number }
/** Counts per `n` people for a test with the given prevalence, sensitivity and specificity (all 0–1). */
export function testMath(prev: number, sens: number, spec: number, n = 1000): TestMath {
  const dis = prev * n;
  const tp = dis * sens;
  const fn = dis - tp;
  const tn = (n - dis) * spec;
  const fp = n - dis - tn;
  return { tp, fp, fn, tn, ppv: tp + fp ? tp / (tp + fp) : 0, npv: tn + fn ? tn / (tn + fn) : 0 };
}

// ───────── Lung
export const packYears = (cigsPerDay: number, years: number) => Math.round((cigsPerDay / 20) * years * 10) / 10;

export function lungEligible(age: number, py: number, smoke: 'current' | 'former' | 'never', quitYears: number) {
  if (smoke === 'never') return { ok: false, why: 'Never smoked' };
  if (age < 50) return { ok: false, why: `Age ${age}: starts at 50` };
  if (age > 80) return { ok: false, why: `Age ${age}: stops after 80` };
  if (py < 20) return { ok: false, why: `${py} pack-years: needs at least 20` };
  if (smoke === 'former' && quitYears > 15) return { ok: false, why: `Quit ${quitYears} years ago: stop once 15 years smoke-free` };
  return { ok: true, why: smoke === 'former' ? `Eligible until ${15 - quitYears} more year${15 - quitYears === 1 ? '' : 's'} smoke-free, or age 80` : 'Eligible: yearly low-dose CT' };
}

// ───────── Alcohol
/** AUDIT-C total 0–12; positive ≥4 in men, ≥3 in women. */
export const auditPositive = (score: number, sex: 'F' | 'M') => score >= (sex === 'F' ? 3 : 4);

// ───────── Diabetes and BP labels
export function glucoseLabel(a1c: number | null, fpg: number | null, ogtt: number | null) {
  const dm = (a1c !== null && a1c >= 6.5) || (fpg !== null && fpg >= 126) || (ogtt !== null && ogtt >= 200);
  const pre = (a1c !== null && a1c >= 5.7) || (fpg !== null && fpg >= 100) || (ogtt !== null && ogtt >= 140);
  return dm ? 'diabetes' : pre ? 'prediabetes' : 'normal';
}

export function bpCategory(sbp: number, dbp: number): 'normal' | 'elevated' | 'stage1' | 'stage2' {
  if (sbp >= 140 || dbp >= 90) return 'stage2';
  if (sbp >= 130 || dbp >= 80) return 'stage1';
  if (sbp >= 120) return 'elevated';
  return 'normal';
}

// ───────── Bone
export function tScoreLabel(t: number) {
  return t <= -2.5 ? 'osteoporosis' : t < -1 ? 'low bone mass' : 'normal';
}
/** BHOF 2022 treatment thresholds. */
export function boneTreat(t: number, hipOrSpineFx: boolean, fraxMajor: number, fraxHip: number) {
  if (hipOrSpineFx) return { treat: true, why: 'Hip or vertebral fracture: treat regardless of T-score' };
  if (t <= -2.5) return { treat: true, why: `T-score ${t}: osteoporosis` };
  if (t < -1 && (fraxHip >= 3 || fraxMajor >= 20)) return { treat: true, why: `Low bone mass with FRAX ${fraxHip >= 3 ? `hip ${fraxHip}% (≥3%)` : `major ${fraxMajor}% (≥20%)`}` };
  return { treat: false, why: t < -1 ? 'Low bone mass, FRAX below thresholds: lifestyle, recheck later' : 'Normal bone density' };
}

// ───────── Vaccine rules lab
export function hpvDoses(startAge: number, immuno: boolean) {
  if (immuno) return { n: 3, plan: '3 doses at 0, 1–2 and 6 months (immunocompromised at any age)' };
  if (startAge < 9) return { n: 0, plan: 'Not before 9' };
  if (startAge <= 14) return { n: 2, plan: '2 doses at 0 and 6–12 months (at least 5 months apart)' };
  if (startAge <= 26) return { n: 3, plan: '3 doses at 0, 1–2 and 6 months' };
  if (startAge <= 45) return { n: 3, plan: 'Shared decision at 27–45; if given, 3 doses' };
  return { n: 0, plan: 'Not recommended after 45' };
}

/** Rotavirus: can this dose be given at this age (in weeks)? */
export function rotaOk(ageWeeks: number, firstDose: boolean) {
  if (ageWeeks < 6) return { ok: false, why: 'Too young: minimum age is 6 weeks' };
  if (firstDose && ageWeeks >= 15) return { ok: false, why: 'Do not start at 15 weeks 0 days or later' };
  if (ageWeeks > 34.7) return { ok: false, why: 'Past 8 months 0 days: no more doses' };
  return { ok: true, why: firstDose ? 'Can start now' : 'Can give: before 8 months 0 days' };
}

/** Infant RSV antibody decision for the coming season. */
export function rsvMab(ageMonths: number, maternalDaysBeforeBirth: number | null, highRisk: boolean, weightKg: number) {
  if (ageMonths < 8) {
    if (maternalDaysBeforeBirth !== null && maternalDaysBeforeBirth >= 14) return { give: false, dose: '', why: 'Mother vaccinated ≥14 days before birth: antibody usually not needed' };
    return { give: true, dose: weightKg < 5 ? 'Nirsevimab 50 mg, or clesrovimab 105 mg' : 'Nirsevimab 100 mg, or clesrovimab 105 mg', why: maternalDaysBeforeBirth === null ? 'Mother not vaccinated' : 'Mother vaccinated <14 days before birth' };
  }
  if (ageMonths <= 19 && highRisk) return { give: true, dose: 'Nirsevimab 200 mg (2 × 100 mg) for the second season', why: 'High risk, 8–19 months' };
  return { give: false, dose: '', why: ageMonths <= 19 ? '8–19 months without a high-risk condition: not needed' : 'Older than 19 months' };
}

// ───────── Planner
export function plan(p: Profile) {
  const out: { id: string; name: string; domain: string; grade: string; org: string; src: string[]; v: Verdict }[] = [];
  for (const r of RECS) {
    if (!r.check) continue;
    const v = r.check(p);
    if (v) out.push({ id: r.id, name: r.name, domain: r.domain, grade: r.grade, org: r.org, src: r.src, v });
  }
  return out;
}

export interface VaxItem { name: string; what: string; src: string[] }
/** Adult and adolescent vaccines due, from the CDC schedule in effect. */
export function vaxPlan(p: Profile): VaxItem[] {
  const a = p.age;
  const out: VaxItem[] = [];
  out.push({ name: 'Influenza', what: a >= 65 ? 'Every year: high-dose, recombinant or adjuvanted' : 'Every year', src: ['cdc-flu'] });
  if (a >= 18) out.push({ name: 'COVID-19', what: '2026–27 dose (CDC: all adults)', src: ['cdc-covid'] });
  else out.push({ name: 'COVID-19', what: p.immuno ? 'Recommended (immunocompromised)' : 'Shared decision (CDC); AAP: if high risk or never vaccinated', src: ['cdc-covid', 'aap-covid'] });
  if (p.pregnant) {
    out.push({ name: 'Tdap', what: 'This pregnancy, early in weeks 27–36', src: ['cdc-adult-notes'] });
    out.push({ name: 'RSV (Abrysvo)', what: 'At 32–36 weeks if delivering in RSV season, or infant antibody instead', src: ['cdc-rsv', 'acog-imm'] });
  } else if (a >= 19) out.push({ name: 'Td/Tdap', what: 'Tdap once if never had it at 10+, then every 10 years', src: ['cdc-adult-notes'] });
  if (a < 19) {
    if (a <= 12) out.push({ name: 'Tdap, HPV, MenACWY', what: 'At 11–12 years', src: ['cdc-child-notes'] });
    if (a >= 13 && a <= 15) out.push({ name: 'Catch-up', what: 'Tdap, HPV, MenACWY if missed', src: ['cdc-child-notes'] });
    if (a >= 16) out.push({ name: 'MenACWY booster; MenB', what: 'Booster at 16; MenB by shared decision (16–23)', src: ['cdc-child-notes'] });
  }
  if (a <= 26 && !p.pregnant) out.push({ name: 'HPV', what: a < 15 && !p.immuno ? 'Catch-up: 2 doses if not started' : 'Catch-up through 26: 3 doses if starting now', src: ['cdc-adult-notes', 'cdc-child-notes'] });
  if (a >= 27 && a <= 45 && !p.pregnant) out.push({ name: 'HPV', what: 'Shared decision at 27–45', src: ['cdc-adult-notes'] });
  if (a >= 19 && a <= 59) out.push({ name: 'Hepatitis B', what: 'If not already vaccinated (all 19–59)', src: ['cdc-adult-notes'] });
  if (a >= 60 && p.hbvRisk) out.push({ name: 'Hepatitis B', what: 'If not vaccinated (60+ with risk factors)', src: ['cdc-adult-notes'] });
  if (a >= 50 || (a >= 19 && (p.chronic || p.immuno || p.smoke === 'current'))) out.push({ name: 'Pneumococcal', what: 'PCV20 or PCV21 once (or PCV15 then PPSV23)', src: ['cdc-adult-notes'] });
  if (a >= 50 || (a >= 19 && p.immuno)) out.push({ name: 'Zoster (Shingrix)', what: p.immuno ? '2 doses, second after 1–2 months' : '2 doses, 2–6 months apart', src: ['cdc-adult-notes', 'mmwr-rzv'] });
  if (a >= 75 || (a >= 50 && (p.chronic || p.immuno))) out.push({ name: 'RSV', what: 'One dose (not repeated)', src: ['cdc-adult-notes'] });
  if (p.hivRisk && a >= 18) out.push({ name: 'Mpox; hepatitis A', what: 'Jynneos 2 doses 28 days apart if at risk; hepatitis A if not immune', src: ['cdc-adult-notes'] });
  return out;
}

export const DEFAULT_PROFILE: Profile = {
  age: 52, sex: 'F', pregnant: false, smoke: 'former', packYears: 25, quitYears: 6, bmi: 28, asian: false,
  sexActive: true, hivRisk: false, hbvRisk: false, cvdRisk: true, pce: 8, boneRisk: false, famCRC: 'none',
  fallRisk: false, immuno: false, chronic: false, hyst: false,
};
