// Immunization schedules as of 2026-12-11.
// Legally in effect: CDC July 2025 schedule (the January 2026 changes and the votes of the reconstituted ACIP were stayed by a federal court on 2026-03-16).

export type View = 'cdc' | 'aap' | 'stayed';
export type Kind = 'dose' | 'range' | 'catch' | 'risk' | 'scdm' | 'annual';

export interface Seg { from: number; to: number; kind: Kind; text?: string }

export interface VaxRow {
  id: string;
  name: string;
  /** what the row means, for the detail panel */
  rule: string;
  cdc: Seg[];
  aap?: Seg[];
  stayed?: Seg[];
  /** how the views differ, if they do */
  diff?: string;
  src: string[];
}

export const CHILD_COLS = ['Birth', '1 mo', '2 mo', '4 mo', '6 mo', '9 mo', '12 mo', '15 mo', '18 mo', '19–23 mo', '2–3 y', '4–6 y', '7–10 y', '11–12 y', '13–15 y', '16 y', '17–18 y'];

export const KIND_INFO: Record<Kind, { label: string; cls: string }> = {
  dose: { label: 'Routine dose', cls: 'bg-emerald-500 text-white' },
  range: { label: 'Routine, range of ages', cls: 'bg-emerald-500/60 text-emerald-950 dark:text-white' },
  annual: { label: 'Every year', cls: 'bg-teal-500/70 text-teal-950 dark:text-white' },
  catch: { label: 'Catch-up', cls: 'bg-amber-400/70 text-amber-950' },
  risk: { label: 'Certain high-risk groups', cls: 'bg-violet-500/60 text-violet-950 dark:text-white' },
  scdm: { label: 'Shared or individual decision', cls: 'bg-sky-500/50 text-sky-950 dark:text-white' },
};

const s = (from: number, to: number, kind: Kind, text?: string): Seg => ({ from, to, kind, text });

export const CHILD_ROWS: VaxRow[] = [
  {
    id: 'hepb', name: 'Hepatitis B',
    rule: '3 doses: birth (within 24 h if ≥2,000 g and stable), 1–2 mo, 6–18 mo. Under 2,000 g: first dose at 1 month or discharge. Mother HBsAg-positive: vaccine plus HBIG within 12 h.',
    cdc: [s(0, 0, 'dose', '1'), s(1, 2, 'range', '2'), s(4, 8, 'range', '3'), s(9, 16, 'catch')],
    stayed: [s(0, 0, 'risk', 'HBsAg+'), s(1, 16, 'scdm', 'individual decision; first dose ≥2 mo')],
    diff: 'A December 2025 ACIP vote made the birth dose an individual decision when the mother is HBsAg-negative. That vote is stayed; the universal birth dose stands. AAP and AAFP keep the universal birth dose.',
    src: ['cdc-child-notes', 'cdc-hepb-vote', 'court-stay'],
  },
  {
    id: 'rsv', name: 'RSV antibody',
    rule: 'Nirsevimab or clesrovimab: 1 dose for infants under 8 months born during or entering their first RSV season (about October–March), ideally in the first week of life, unless the mother got RSV vaccine ≥14 days before birth. Second season (8–19 mo): nirsevimab only, for high-risk children.',
    cdc: [s(0, 4, 'dose', '<8 mo, in season'), s(5, 8, 'risk', '2nd season')],
    stayed: [s(0, 4, 'risk'), s(5, 8, 'risk', '2nd season')],
    diff: 'Clesrovimab came from a June 2025 ACIP vote that is now stayed, but CDC guidance (as of November 2026) still lists both products for the first season, and AAP and AAFP recommend either. Second-season risk groups: chronic lung disease of prematurity needing support in the 6 months before the season, severe immunocompromise, severe cystic fibrosis, American Indian or Alaska Native; AAP lists more. The stayed January 2026 schedule moved infant RSV antibody to high-risk only.',
    src: ['mmwr-rsv-infant', 'cdc-rsv', 'lbl-nirsevimab', 'aap-rsv', 'immunize-rsv', 'aafp-rsv-2026'],
  },
  {
    id: 'rota', name: 'Rotavirus',
    rule: 'RV1 (Rotarix): 2 doses at 2 and 4 mo. RV5 (RotaTeq): 3 doses at 2, 4, 6 mo. Do not start at 15 weeks 0 days or later. Last dose by 8 months 0 days. If any dose was RV5 or unknown, give 3 doses.',
    cdc: [s(2, 2, 'dose', '1'), s(3, 3, 'dose', '2'), s(4, 4, 'dose', '3 (RV5)')],
    stayed: [s(2, 4, 'scdm', 'individual decision')],
    diff: 'The stayed January 2026 schedule made rotavirus an individual decision.',
    src: ['cdc-child-notes', 'cdc-jan2026'],
  },
  {
    id: 'dtap', name: 'DTaP',
    rule: '5 doses: 2, 4, 6, 15–18 mo, 4–6 y. Dose 4 can be given from 12 mo if ≥6 mo after dose 3. Dose 5 is not needed if dose 4 was given at ≥4 y and ≥6 mo after dose 3.',
    cdc: [s(2, 2, 'dose', '1'), s(3, 3, 'dose', '2'), s(4, 4, 'dose', '3'), s(7, 8, 'range', '4'), s(9, 10, 'catch'), s(11, 11, 'dose', '5')],
    src: ['cdc-child-notes'],
  },
  {
    id: 'hib', name: 'Hib',
    rule: 'ActHIB, Hiberix, Pentacel or Vaxelis: 2, 4, 6 mo plus a booster at 12–15 mo. PedvaxHIB: 2 and 4 mo plus a booster (no 6-mo dose). Healthy unvaccinated children 60 mo or older need no catch-up.',
    cdc: [s(2, 2, 'dose', '1'), s(3, 3, 'dose', '2'), s(4, 4, 'dose', '3*'), s(6, 7, 'range', 'booster'), s(8, 10, 'catch', 'to 59 mo')],
    src: ['cdc-child-notes'],
  },
  {
    id: 'pcv', name: 'Pneumococcal (PCV15/PCV20)',
    rule: '4 doses: 2, 4, 6, 12–15 mo. Healthy 2–4 y with an incomplete series: 1 dose. Healthy children 5 y and older: not routine. Risk conditions 6–18 y: give.',
    cdc: [s(2, 2, 'dose', '1'), s(3, 3, 'dose', '2'), s(4, 4, 'dose', '3'), s(6, 7, 'range', '4'), s(8, 10, 'catch'), s(11, 16, 'risk')],
    src: ['cdc-child-notes'],
  },
  {
    id: 'ipv', name: 'Polio (IPV)',
    rule: '4 doses: 2, 4, 6–18 mo, 4–6 y. The last dose must be at ≥4 y and ≥6 mo after the previous one.',
    cdc: [s(2, 2, 'dose', '1'), s(3, 3, 'dose', '2'), s(4, 8, 'range', '3'), s(11, 11, 'dose', '4'), s(12, 16, 'catch')],
    src: ['cdc-child-notes'],
  },
  {
    id: 'covid', name: 'COVID-19',
    rule: 'CDC: recommended for moderately or severely immunocompromised children 6 mo–17 y; shared clinical decision for all others. Under 5 y: Moderna is the only option. AAP: all children 6–23 months, plus high-risk children 2–18, those never vaccinated, congregate settings and household contacts of high-risk people.',
    cdc: [s(4, 16, 'scdm', 'shared decision; give if immunocompromised')],
    aap: [s(4, 9, 'dose', '6–23 mo: all'), s(10, 16, 'risk', 'high risk + others on request')],
    stayed: [s(4, 16, 'scdm')],
    diff: 'CDC moved healthy children to shared decision in May 2025; the court did not stay that change. AAP recommends vaccine for all children 6–23 months.',
    src: ['cdc-covid', 'aap-covid', 'crs-covid'],
  },
  {
    id: 'flu', name: 'Influenza',
    rule: 'Every year from 6 months. Children 6 mo–8 y who have had fewer than 2 prior doses get 2 doses 4 weeks apart. Egg allergy is not a contraindication.',
    cdc: [s(4, 16, 'annual', 'every year (2 doses first time if <9 y)')],
    stayed: [s(4, 16, 'scdm', 'individual decision')],
    diff: 'The stayed January 2026 schedule made flu vaccine an individual decision. A 2025 vote for thimerosal-free flu vaccine only is also stayed. AAP does not prefer one flu product over another.',
    src: ['mmwr-flu', 'cdc-flu', 'aap-flu'],
  },
  {
    id: 'mmr', name: 'MMR',
    rule: '2 doses: 12–15 mo and 4–6 y. Infants 6–11 mo traveling abroad: 1 early dose, then the usual 2 doses. For dose 1 at 12–47 mo, separate MMR and varicella shots are preferred (fewer febrile seizures than MMRV).',
    cdc: [s(4, 5, 'risk', 'travel 6–11 mo'), s(6, 7, 'range', '1'), s(8, 10, 'catch'), s(11, 11, 'dose', '2'), s(12, 16, 'catch')],
    diff: 'A 2025 vote against MMRV under 4 years is stayed; the older “separate is preferred, MMRV allowed if parents prefer” note applies.',
    src: ['cdc-child-notes', 'hhs-mmrv'],
  },
  {
    id: 'var', name: 'Varicella',
    rule: '2 doses: 12–15 mo and 4–6 y. Dose 2 can come ≥3 months after dose 1 (under 13).',
    cdc: [s(6, 7, 'range', '1'), s(8, 10, 'catch'), s(11, 11, 'dose', '2'), s(12, 16, 'catch')],
    src: ['cdc-child-notes'],
  },
  {
    id: 'hepa', name: 'Hepatitis A',
    rule: '2 doses at 12–23 mo, at least 6 months apart. Catch-up for anyone 2–18 not vaccinated.',
    cdc: [s(6, 9, 'range', '2 doses ≥6 mo apart'), s(10, 16, 'catch')],
    stayed: [s(6, 16, 'scdm', 'individual decision; travel')],
    diff: 'The stayed January 2026 schedule made hepatitis A an individual or travel decision.',
    src: ['cdc-child-notes', 'aap-2025'],
  },
  {
    id: 'tdap', name: 'Tdap',
    rule: '1 dose at 11–12 y. Catch-up for older children who missed it.',
    cdc: [s(12, 12, 'catch'), s(13, 13, 'dose'), s(14, 16, 'catch')],
    src: ['cdc-child-age'],
  },
  {
    id: 'hpv', name: 'HPV',
    rule: 'Start at 9–14 y: 2 doses (0 and 6–12 months; at least 5 months apart). Start at 15+ or immunocompromised: 3 doses (0, 1–2, 6 months). CDC: routine at 11–12, may start at 9. AAP: start at 9–12.',
    cdc: [s(12, 12, 'range', 'may start at 9'), s(13, 13, 'dose', '2 doses'), s(14, 16, 'catch')],
    aap: [s(12, 13, 'dose', 'start 9–12'), s(14, 16, 'catch')],
    stayed: [s(13, 13, 'dose', '1 dose'), s(14, 16, 'catch')],
    diff: 'AAP starts HPV at 9–12. The stayed January 2026 schedule cut HPV to 1 dose; FDA has not approved a 1-dose regimen.',
    src: ['cdc-child-notes', 'aap-2025', 'aafp-schedule', 'cdc-jan2026'],
  },
  {
    id: 'menacwy', name: 'MenACWY',
    rule: 'Dose 1 at 11–12, booster at 16. First dose at 13–15: booster at 16–18. High-risk children from 2 months (asplenia, complement deficiency, HIV). Penbraya or Penmenvy (MenABCWY) may replace MenACWY + MenB at age 10+ when both are due.',
    cdc: [s(2, 12, 'risk', 'high risk'), s(13, 13, 'dose', '1'), s(14, 14, 'catch'), s(15, 15, 'dose', 'booster'), s(16, 16, 'catch')],
    stayed: [s(2, 12, 'risk', 'high risk'), s(13, 16, 'scdm', 'individual decision')],
    diff: 'The stayed January 2026 schedule made MenACWY a high-risk or individual decision.',
    src: ['cdc-child-notes', 'aap-2025'],
  },
  {
    id: 'menb', name: 'MenB',
    rule: 'Shared decision for 16–23 y (best at 16–18): Bexsero or Trumenba, 2 doses at least 6 months apart, same brand. High-risk children from age 10.',
    cdc: [s(12, 14, 'risk', 'high risk from 10'), s(15, 16, 'scdm', 'shared decision')],
    stayed: [s(12, 16, 'risk', 'high risk only')],
    src: ['cdc-child-notes'],
  },
];

export const ADULT_COLS = ['19–26', '27–49', '50–64', '65–74', '75+'];

export const ADULT_ROWS: VaxRow[] = [
  { id: 'a-flu', name: 'Influenza', rule: 'Every year for all adults. Age 65+: high-dose, recombinant or adjuvanted vaccine preferred.', cdc: [s(0, 2, 'annual', 'yearly'), s(3, 4, 'annual', 'yearly: high-dose, recombinant or adjuvanted')], src: ['cdc-flu'] },
  { id: 'a-covid', name: 'COVID-19', rule: 'CDC 2026–27: recommended for all adults 18+. A September 2025 vote to make it an individual decision is stayed.', cdc: [s(0, 4, 'annual', '2026–27 dose')], src: ['cdc-covid'] },
  { id: 'a-tdap', name: 'Tdap / Td', rule: 'One Tdap if never given at 10+, then Td or Tdap every 10 years. Wounds: booster if >10 y (clean minor) or >5 y (other wounds). Tdap in every pregnancy at 27–36 weeks.', cdc: [s(0, 4, 'range', 'Tdap once, then every 10 y')], src: ['cdc-adult-notes'] },
  { id: 'a-rsv', name: 'RSV', rule: 'One dose for all adults 75+ and adults 50–74 at increased risk: chronic heart disease (not hypertension alone), chronic lung disease including asthma, end-stage kidney disease or dialysis, diabetes with complications or on insulin or an SGLT2 inhibitor, neurologic conditions that impair airway clearance, chronic liver disease, sickle cell or thalassemia, BMI ≥40, moderate or severe immunocompromise, nursing home residence, or frailty and other factors. The patient’s own report of risk is enough. No repeat doses; best given late summer or early fall. Pregnancy: Abrysvo at 32–36 weeks in season.', cdc: [s(2, 3, 'risk', '50–74 at increased risk'), s(4, 4, 'dose', 'once')], src: ['cdc-adult-notes', 'cdc-rsv', 'cdc-rsv-adult'] },
  { id: 'a-pcv', name: 'Pneumococcal', rule: 'All adults 50+, and 19–49 with a risk condition, if not previously vaccinated: PCV20 or PCV21 alone, or PCV15 followed by PPSV23 at least 1 year later.', cdc: [s(0, 1, 'risk', 'risk conditions'), s(2, 4, 'dose', 'PCV20 or PCV21 once')], src: ['cdc-adult-notes'] },
  { id: 'a-rzv', name: 'Zoster (RZV, Shingrix)', rule: '2 doses 2–6 months apart from 50. Immunocompromised from 19: 2 doses, second at 1–2 months. Give regardless of prior Zostavax (wait ≥8 weeks after it) or shingles history.', cdc: [s(0, 1, 'risk', 'immunocompromised'), s(2, 4, 'dose', '2 doses')], src: ['cdc-adult-notes', 'mmwr-rzv', 'cdc-shingles'] },
  { id: 'a-hpv', name: 'HPV', rule: 'Catch-up through 26. Ages 27–45: shared decision. 3 doses if started at 15+.', cdc: [s(0, 0, 'catch', 'through 26'), s(1, 1, 'scdm', '27–45')], src: ['cdc-adult-notes'] },
  { id: 'a-hepb', name: 'Hepatitis B', rule: 'All adults 19–59. Age 60+ with risk factors should get it; 60+ without risk factors may. Heplisav-B: 2 doses ≥4 weeks apart. Engerix-B, Recombivax HB, PreHevbrio: 0, 1, 6 months.', cdc: [s(0, 2, 'dose', '19–59: all'), s(3, 4, 'risk', '60+: risk (others may)')], src: ['cdc-adult-notes'] },
  { id: 'a-mmr', name: 'MMR and varicella', rule: 'No evidence of immunity: MMR 1 dose (2 for some risk groups); varicella 2 doses 4–8 weeks apart. Both are live: not in pregnancy or severe immunocompromise.', cdc: [s(0, 2, 'catch', 'if not immune')], src: ['cdc-adult-notes'] },
  { id: 'a-mening', name: 'Meningococcal', rule: 'Risk-based: asplenia, complement deficiency or inhibitor use, HIV (MenACWY), microbiologists, outbreaks, travel; MenACWY for first-year college students in residence halls. MenB by shared decision at 16–23.', cdc: [s(0, 4, 'risk', 'risk-based')], src: ['cdc-adult-notes'] },
  { id: 'a-mpox', name: 'Mpox', rule: 'Adults at risk: Jynneos, 2 doses 28 days apart.', cdc: [s(0, 4, 'risk', 'at risk')], src: ['cdc-adult-notes'] },
  { id: 'a-chik', name: 'Chikungunya', rule: 'Travelers to outbreak areas: Vimkunya (age 12+). The live Ixchiq vaccine lost its US license (suspended August 2025, revoked January 2026).', cdc: [s(0, 4, 'risk', 'outbreak travel')], src: ['cdc-chik', 'fda-ixchiq'] },
];

export const POLICY: { date: string; text: string; status: 'stayed' | 'in force' | 'context' }[] = [
  { date: '2025-04', text: 'ACIP: MenABCWY allowed when MenACWY and MenB are both due; RSV vaccine for adults 50–59 at increased risk.', status: 'in force' },
  { date: '2025-05', text: 'HHS directive: COVID-19 vaccine becomes a shared decision for healthy children; no CDC guidance for pregnancy.', status: 'in force' },
  { date: '2025-06', text: 'All 17 ACIP members removed and replaced.', status: 'context' },
  { date: '2025-06', text: 'New ACIP votes: clesrovimab; thimerosal-free flu vaccine only.', status: 'stayed' },
  { date: '2025-07', text: 'CDC posts the July 2025 child and adult schedules. These are the schedules in effect today.', status: 'in force' },
  { date: '2025-09', text: 'ACIP votes: COVID-19 by individual decision for all ages; no MMRV under 4 years.', status: 'stayed' },
  { date: '2025-12', text: 'ACIP votes: hepatitis B birth dose by individual decision when the mother is HBsAg-negative.', status: 'stayed' },
  { date: '2026-01', text: 'CDC issues a new childhood schedule without an ACIP vote: 11 diseases routine, others by individual decision or high risk, HPV 1 dose.', status: 'stayed' },
  { date: '2026-01', text: 'AAP publishes its 2026 schedule, largely unchanged; AAFP and others endorse it.', status: 'context' },
  { date: '2026-03', text: 'Federal court (AAP v. Kennedy) stays the January 2026 schedule, the 13 new ACIP appointments and all their votes. CDC reverts to the July 2025 schedule.', status: 'context' },
  { date: '2026-06', text: 'ACOG publishes its 2026 maternal schedule; a September addendum extends the pregnancy RSV vaccine window to March 1.', status: 'context' },
  { date: '2026-09', text: 'CDC 2026–27 flu and COVID guidance keeps the July 2025 recommendations; AAP recommends COVID vaccine for all children 6–23 months.', status: 'context' },
  { date: '2026-12', text: 'Appeal on the ACIP part of the order still undecided. No ACIP meeting in 2026; the earliest is February 2027. Major insurers pledge to keep covering ACIP-recommended vaccines through 2027.', status: 'context' },
];
