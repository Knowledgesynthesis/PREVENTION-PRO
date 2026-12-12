import type { Domain, Profile, Rec, Verdict } from './types';

const v = (level: Verdict['level'], what: string, why: string): Verdict => ({ level, what, why });
const F = (p: Profile) => p.sex === 'F';
const smoked = (p: Profile) => p.smoke !== 'never';

/**
 * Preventive recommendations in force on 2026-12-11.
 * USPSTF grades are the last published versions; the Task Force has published no final statement since June 2025.
 */
export const RECS: Rec[] = [
  // ───────────────────────── Cancer
  {
    id: 'breast', name: 'Breast cancer', domain: 'cancer', org: 'USPSTF', grade: 'B', year: 2024, sex: 'F',
    who: 'Women 40–74', what: 'Mammography every 2 years',
    bands: [{ from: 40, to: 74, grade: 'B', label: 'every 2 y' }, { from: 75, to: 90, grade: 'I', label: 'decide together' }],
    traps: [
      'Start is 40, not 50. The 2016 “50–74, and 40–49 by choice” rule was replaced in 2024.',
      'Dense breasts: extra ultrasound or MRI is an I grade, not a recommendation.',
      'BRCA carriers, chest radiation before 30 and similar high-risk patients follow high-risk protocols, not this rule.',
    ],
    check: (p) => (!F(p) ? null : p.age >= 40 && p.age <= 74 ? v('do', 'Mammogram every 2 years', 'Woman aged 40–74 (B)') : p.age >= 75 ? v('info', 'Mammography: evidence insufficient at 75+', 'Decide with her based on health and wishes (I)') : null),
    src: ['uspstf-breast'],
  },
  {
    id: 'cervical', name: 'Cervical cancer', domain: 'cancer', org: 'USPSTF', grade: 'A', year: 2018, sex: 'F',
    who: 'Women 21–65 with a cervix',
    what: '21–29: cytology every 3 y. 30–65: cytology every 3 y, HPV test alone every 5 y, or cotest every 5 y',
    status: 'A 2024 draft makes primary HPV every 5 years the preferred test at 30–65 and allows self-collected samples. The final vote (November 2026) is not yet published, so the 2018 statement is still in force.',
    bands: [
      { from: 12, to: 20, grade: 'D', label: 'do not screen' },
      { from: 21, to: 29, grade: 'A', label: 'cytology q3y' },
      { from: 30, to: 65, grade: 'A', label: 'HPV q5y / cytology q3y' },
      { from: 66, to: 90, grade: 'D', label: 'stop if adequate' },
    ],
    traps: [
      'Under 21: no screening, whatever the sexual history (D).',
      'Over 65 stop only if prior screening was adequate: 3 negative cytology results or 2 negative cotests in the last 10 years, the most recent within 5 years.',
      'After hysterectomy with the cervix removed and no history of CIN2+: stop (D).',
      'HIV and other immunocompromise are outside this rule; those patients follow their own schedule.',
    ],
    check: (p) => {
      if (!F(p)) return null;
      if (p.hyst) return v('avoid', 'No cervical screening', 'Cervix removed for benign reasons, no CIN2+ history (D)');
      if (p.immuno) return v('discuss', 'Cervical screening on the immunocompromised schedule', 'USPSTF rule does not cover immunocompromise');
      if (p.age < 21) return v('avoid', 'No cervical screening before 21', 'Under 21 (D)');
      if (p.age <= 29) return v('do', 'Cervical cytology every 3 years', 'Age 21–29 (A)');
      if (p.age <= 65) return v('do', 'HPV test every 5 y (or cytology q3y, or cotest q5y)', 'Age 30–65 (A)');
      return v('avoid', 'Stop cervical screening if prior screening adequate', 'Over 65 with adequate negative history (D)');
    },
    src: ['uspstf-cervical', 'uspstf-cervical-draft'],
  },
  {
    id: 'crc', name: 'Colorectal cancer', domain: 'cancer', org: 'USPSTF', grade: 'A', year: 2021,
    who: 'Adults 45–75 (45–49 B, 50–75 A); 76–85 selectively (C)',
    what: 'FIT yearly, stool DNA-FIT every 1–3 y, CT colonography every 5 y, sigmoidoscopy every 5 y (or every 10 y plus yearly FIT), or colonoscopy every 10 y',
    bands: [{ from: 45, to: 49, grade: 'B', label: 'start' }, { from: 50, to: 75, grade: 'A', label: 'any test' }, { from: 76, to: 85, grade: 'C', label: 'selective' }],
    traps: [
      'A positive stool test means colonoscopy, ideally within 3–6 months, not a repeat stool test.',
      'Family history changes the start: a parent, sibling or child with CRC or advanced adenoma before 60, or two such relatives at any age, means colonoscopy every 5 y from 40 or 10 y before the youngest diagnosis.',
      'Over 75: weigh health and past screening. Someone never screened gains the most.',
    ],
    check: (p) => {
      if (p.famCRC === 'oneUnder60' || p.famCRC === 'two') {
        if (p.age >= 40) return v('do', 'Colonoscopy every 5 years', 'Close relative diagnosed <60, or 2 relatives: start at 40 or 10 y before the youngest diagnosis, whichever is earlier (USMSTF)');
        if (p.age >= 18) return v('discuss', 'Colonoscopy from 10 years before the youngest relative’s diagnosis', 'Close relative diagnosed <60, or 2 relatives (USMSTF)');
      }
      if (p.famCRC === 'one60plus' && p.age >= 40 && p.age < 45) return v('do', 'Average-risk test options, starting at 40', 'One close relative diagnosed at 60 or older (USMSTF)');
      if (p.age >= 45 && p.age <= 49) return v('do', 'Start CRC screening (FIT yearly or colonoscopy q10y, etc.)', 'Age 45–49 (B)');
      if (p.age >= 50 && p.age <= 75) return v('do', 'CRC screening: FIT yearly or colonoscopy every 10 y (or other options)', 'Age 50–75 (A)');
      if (p.age >= 76 && p.age <= 85) return v('discuss', 'CRC screening only if health and past screening favor it', 'Age 76–85 (C)');
      return null;
    },
    src: ['uspstf-crc', 'usmstf', 'afp-fit'],
  },
  {
    id: 'lung', name: 'Lung cancer', domain: 'cancer', org: 'USPSTF', grade: 'B', year: 2021,
    who: 'Age 50–80, ≥20 pack-years, smoking now or quit within 15 years', what: 'Low-dose CT every year',
    bands: [{ from: 50, to: 80, grade: 'B', label: 'yearly LDCT', only: '≥20 pack-years, quit ≤15 y' }],
    traps: [
      'Pack-years = packs per day × years smoked. One pack is 20 cigarettes.',
      'Stop once the person has not smoked for 15 years, or if health limits life expectancy or willingness to have lung surgery.',
      'The 2013 rule (55–80, 30 pack-years) is out of date.',
    ],
    check: (p) => {
      if (p.age < 50 || p.age > 80 || p.smoke === 'never') return null;
      if (p.packYears < 20) return v('info', 'Not eligible for lung CT', `${p.packYears} pack-years (needs ≥20)`);
      if (p.smoke === 'former' && p.quitYears > 15) return v('info', 'Lung CT no longer indicated', `Quit ${p.quitYears} years ago (more than 15)`);
      return v('do', 'Low-dose CT every year', `Age ${p.age}, ${p.packYears} pack-years, ${p.smoke === 'current' ? 'smokes now' : `quit ${p.quitYears} y ago`} (B)`);
    },
    src: ['uspstf-lung'],
  },
  {
    id: 'prostate', name: 'Prostate cancer', domain: 'cancer', org: 'USPSTF', grade: 'C', year: 2018, sex: 'M',
    who: 'Men 55–69: individual decision. 70+: do not screen', what: 'PSA only after a talk about benefits and harms',
    status: 'Update in progress; no draft published.',
    bands: [{ from: 55, to: 69, grade: 'C', label: 'PSA by choice' }, { from: 70, to: 90, grade: 'D', label: 'do not screen' }],
    traps: ['C means offer only after discussing false positives, biopsy harms and overtreatment.', 'From 70, PSA screening is a D.'],
    check: (p) => (F(p) ? null : p.age >= 55 && p.age <= 69 ? v('discuss', 'PSA only after shared decision', 'Man aged 55–69 (C)') : p.age >= 70 ? v('avoid', 'No PSA screening', 'Man aged 70+ (D)') : null),
    src: ['uspstf-prostate'],
  },
  {
    id: 'skin', name: 'Sun protection counseling', domain: 'cancer', org: 'USPSTF', grade: 'B', year: 2018,
    who: 'Fair skin, age 6 months–24 years (and parents of young children); over 24 selectively', what: 'Counsel to limit UV exposure',
    bands: [{ from: 0, to: 24, grade: 'B', label: 'counsel', only: 'fair skin' }, { from: 25, to: 90, grade: 'C', label: 'selective' }],
    traps: ['This is counseling, not skin checks. Teaching skin self-exam is an I grade.'],
    check: (p) => (p.age <= 24 ? v('do', 'Sun protection counseling if fair skin', 'Age ≤24 (B)') : null),
    src: ['uspstf-skin'],
  },

  // ───────────────────────── Cardiometabolic
  {
    id: 'htn', name: 'High blood pressure', domain: 'cardio', org: 'USPSTF', grade: 'A', year: 2021,
    who: 'All adults 18+', what: 'Office BP, confirmed outside the office (home or ambulatory) before diagnosing',
    bands: [{ from: 18, to: 39, grade: 'A', label: 'every 3–5 y if low risk' }, { from: 40, to: 90, grade: 'A', label: 'yearly' }],
    traps: [
      'Yearly from 40 or with risk (obesity, Black race, high-normal BP). Every 3–5 years for 18–39 without risk and with normal readings.',
      'Confirm with home or ambulatory readings before labeling hypertension.',
      'Treatment (2025 AHA/ACC): stage 1 gets medicine now if there is heart disease, diabetes, kidney disease or PREVENT CVD risk ≥7.5%, otherwise 3–6 months of lifestyle first. Stage 2 starts two drugs, ideally one pill. Target <130/80.',
      'Categories since 2025: normal <120/80, elevated 120–129/<80, stage 1 130–139 or 80–89, stage 2 ≥140 or ≥90.',
    ],
    check: (p) => (p.age >= 18 ? v('do', p.age >= 40 ? 'BP check every year' : 'BP check every 3–5 years (yearly if at risk)', 'All adults (A)') : null),
    src: ['uspstf-htn', 'aha-bp', 'aha-bp-risk', 'acc-hbp'],
  },
  {
    id: 'statin', name: 'Statin for primary prevention', domain: 'cardio', org: 'USPSTF', grade: 'B', year: 2022,
    who: 'Age 40–75 with ≥1 risk factor (dyslipidemia, diabetes, hypertension, smoking)', what: 'Statin if 10-y risk ≥10% (B); 7.5–<10% by choice (C)',
    bands: [{ from: 40, to: 75, grade: 'B', label: 'risk ≥10%', only: '≥1 risk factor' }, { from: 76, to: 90, grade: 'I', label: 'insufficient' }],
    traps: [
      'USPSTF uses the Pooled Cohort Equations. The 2026 ACC/AHA guideline uses PREVENT, which gives lower numbers, so its bands are lower (<3%, 3–5%, 5–10%, ≥10%).',
      'LDL ≥190 mg/dL, diabetes at 40–75 and established ASCVD get a statin whatever the risk score.',
      'Coronary calcium of 0 at borderline or intermediate PREVENT risk lets you defer a statin and recheck in 3–7 years.',
    ],
    check: (p) => {
      if (p.age < 40 || !p.cvdRisk) return null;
      if (p.age > 75) return v('info', 'Statin to start at 76+: evidence insufficient', 'Age over 75 (I)');
      if (p.pce >= 10) return v('do', 'Start a statin', `10-y risk ${p.pce}% with a risk factor (B)`);
      if (p.pce >= 7.5) return v('discuss', 'Statin by shared decision', `10-y risk ${p.pce}% (C)`);
      return v('info', 'No statin by the USPSTF rule', `10-y risk ${p.pce}% (below 7.5%)`);
    },
    src: ['uspstf-statin', 'acc-lipid', 'uic-lipid', 'afp-lipid'],
  },
  {
    id: 'lpa', name: 'Lipoprotein(a)', domain: 'cardio', org: 'ACC/AHA', grade: 'Rec', year: 2026,
    who: 'All adults', what: 'Measure Lp(a) once in adulthood',
    traps: ['A one-time test: Lp(a) is genetically set and barely changes.'],
    check: (p) => (p.age >= 18 ? v('do', 'Lp(a) once in adulthood', 'ACC/AHA 2026') : null),
    src: ['acc-lipid'],
  },
  {
    id: 'aspirin', name: 'Aspirin for primary prevention', domain: 'cardio', org: 'USPSTF', grade: 'C', year: 2022,
    who: '40–59 with 10-y risk ≥10%: individual decision. 60+: do not start', what: 'Low-dose aspirin only after weighing bleeding risk',
    bands: [{ from: 40, to: 59, grade: 'C', label: 'risk ≥10%' }, { from: 60, to: 90, grade: 'D', label: 'do not start' }],
    traps: ['The old “50–59 B” rule is gone. At 60+ starting aspirin for primary prevention is a D.', 'This is about starting. People already on it for secondary prevention keep it.'],
    check: (p) => (p.age >= 60 ? v('avoid', 'Do not start aspirin for primary prevention', 'Age 60+ (D)') : p.age >= 40 && p.pce >= 10 ? v('discuss', 'Aspirin by shared decision, if bleeding risk is low', `Age 40–59, 10-y risk ${p.pce}% (C)`) : null),
    src: ['uspstf-aspirin'],
  },
  {
    id: 'diabetes', name: 'Prediabetes and type 2 diabetes', domain: 'cardio', org: 'USPSTF', grade: 'B', year: 2021,
    who: 'Age 35–70 with overweight or obesity (USPSTF). ADA: everyone from 35', what: 'A1C, fasting glucose or OGTT; repeat every 3 years if normal',
    bands: [{ from: 35, to: 70, grade: 'B', label: 'every 3 y', only: 'overweight or obesity' }],
    traps: [
      'Asian American patients: consider screening at BMI ≥23.',
      'Diabetes: A1C ≥6.5%, fasting ≥126 mg/dL, or 2-h OGTT ≥200. Two abnormal results are needed unless clearly hyperglycemic.',
      'Prediabetes (A1C 5.7–6.4%): retest yearly and refer to lifestyle programs.',
    ],
    check: (p) => {
      const heavy = p.bmi >= (p.asian ? 23 : 25);
      if (p.age >= 35 && p.age <= 70 && heavy) return v('do', 'A1C or fasting glucose every 3 years', `Age ${p.age}, BMI ${p.bmi}${p.asian ? ' (Asian cut-off 23)' : ''} (B)`);
      if (p.age >= 35) return v('do', 'Glucose screening every 3 years', 'ADA 2026 screens everyone from 35');
      return null;
    },
    src: ['uspstf-dm', 'ada-dx'],
  },
  {
    id: 'aaa', name: 'Abdominal aortic aneurysm', domain: 'cardio', org: 'USPSTF', grade: 'B', year: 2019,
    who: 'Men 65–75 who ever smoked (B); men who never smoked selectively (C)', what: 'One-time abdominal ultrasound',
    bands: [{ from: 65, to: 75, grade: 'B', label: 'once', only: 'men who ever smoked' }],
    traps: ['“Ever smoked” means 100 or more cigarettes in a lifetime.', 'Women who never smoked: D. Women who smoked: I.', 'It is a one-time test, not repeated.'],
    check: (p) => {
      if (p.age < 65 || p.age > 75) return null;
      if (!F(p)) return smoked(p) ? v('do', 'One-time ultrasound for AAA', 'Man 65–75 who ever smoked (B)') : v('discuss', 'AAA ultrasound selectively', 'Man 65–75 who never smoked (C)');
      return smoked(p) ? v('info', 'AAA ultrasound: evidence insufficient', 'Woman 65–75 who ever smoked (I)') : v('avoid', 'No AAA screening', 'Woman who never smoked (D)');
    },
    src: ['uspstf-aaa'],
  },
  {
    id: 'obesity', name: 'Obesity (adults)', domain: 'cardio', org: 'USPSTF', grade: 'B', year: 2018,
    who: 'BMI ≥30', what: 'Offer or refer to intensive, multicomponent behavioral programs',
    check: (p) => (p.age >= 18 && p.bmi >= 30 ? v('do', 'Refer to intensive behavioral weight program', `BMI ${p.bmi} (B)`) : null),
    src: ['uspstf-obesity'],
  },
  {
    id: 'diet', name: 'Diet and activity counseling', domain: 'cardio', org: 'USPSTF', grade: 'B', year: 2020,
    who: 'Adults with CVD risk factors (B); without risk factors selectively (C)', what: 'Behavioral counseling on diet and physical activity',
    traps: ['Activity target: 150–300 min/week moderate or 75–150 vigorous, plus strength work on 2+ days (adults).'],
    check: (p) => (p.age >= 18 ? (p.cvdRisk ? v('do', 'Diet and activity counseling', 'Has a CVD risk factor (B)') : v('discuss', 'Diet and activity counseling selectively', 'No CVD risk factors (C)')) : null),
    src: ['uspstf-diet-risk', 'uspstf-diet-norisk', 'pag'],
  },

  // ───────────────────────── Infections
  {
    id: 'hiv', name: 'HIV screening', domain: 'infection', org: 'USPSTF', grade: 'A', year: 2019,
    who: 'Age 15–65; younger or older if at risk; every pregnancy', what: 'HIV antigen/antibody test at least once; repeat if risk continues',
    bands: [{ from: 15, to: 65, grade: 'A', label: 'at least once' }],
    traps: ['Bright Futures: screen once between 15 and 21.', 'In pregnancy, repeat in the third trimester (before 36 weeks) if at high risk.'],
    check: (p) => (p.pregnant ? v('do', 'HIV test this pregnancy', 'All pregnant patients (A)') : p.age >= 15 && p.age <= 65 ? v('do', p.hivRisk ? 'HIV test now and repeat while risk continues' : 'HIV test at least once', 'Age 15–65 (A)') : p.hivRisk ? v('do', 'HIV test', 'At increased risk (A)') : null),
    src: ['uspstf-hiv', 'aap-periodicity'],
  },
  {
    id: 'prep', name: 'HIV PrEP', domain: 'infection', org: 'USPSTF', grade: 'A', year: 2023,
    who: 'Adolescents and adults ≥35 kg at increased risk of HIV', what: 'Oral TDF/FTC or TAF/FTC daily, cabotegravir every 2 months, or lenacapavir every 6 months',
    traps: ['TAF/FTC is not studied for receptive vaginal sex.', 'Test for HIV before starting and before each injection.', 'Lenacapavir (FDA 2025) is newer than the USPSTF statement; CDC recommends it.'],
    check: (p) => (p.hivRisk && p.age >= 12 ? v('do', 'Offer PrEP', 'At increased risk of HIV (A)') : null),
    src: ['uspstf-prep', 'mmwr-prep'],
  },
  {
    id: 'hcv', name: 'Hepatitis C', domain: 'infection', org: 'USPSTF', grade: 'B', year: 2020,
    who: 'Adults 18–79 once (CDC: all adults 18+); every pregnancy', what: 'HCV antibody with reflex RNA; repeat if risk continues',
    bands: [{ from: 18, to: 79, grade: 'B', label: 'once' }],
    traps: ['Pregnancy: test in every pregnancy (CDC).', 'People who inject drugs: test periodically.', 'Infants born to mothers with HCV: HCV RNA at 2–6 months.'],
    check: (p) => (p.pregnant ? v('do', 'HCV test this pregnancy', 'Every pregnancy (CDC)') : p.age >= 18 && p.age <= 79 ? v('do', 'HCV test once', 'Age 18–79 (B)') : null),
    src: ['uspstf-hcv', 'mmwr-hcv'],
  },
  {
    id: 'hbv', name: 'Hepatitis B', domain: 'infection', org: 'CDC / USPSTF', grade: 'B', year: 2023,
    who: 'CDC: all adults once. USPSTF: those at increased risk (B). Pregnancy: every time (A)', what: 'Triple panel once: HBsAg, anti-HBs, total anti-HBc',
    traps: ['HBsAg alone misses past infection and does not show immunity; the triple panel answers all three.', 'In pregnancy, HBsAg every pregnancy even if vaccinated.'],
    check: (p) => (p.pregnant ? v('do', 'HBsAg this pregnancy', 'Every pregnancy (A)') : p.hbvRisk ? v('do', 'HBV triple panel', 'At increased risk (B)') : p.age >= 18 ? v('do', 'HBV triple panel once', 'CDC 2023: all adults once') : null),
    src: ['mmwr-hbv', 'uspstf-hbv', 'uspstf-hbv-preg'],
  },
  {
    id: 'syphilis', name: 'Syphilis', domain: 'infection', org: 'USPSTF', grade: 'A', year: 2022,
    who: 'Nonpregnant people at increased risk; all pregnant people early', what: 'Treponemal or nontreponemal test',
    traps: ['ACOG (2024) also tests everyone in the third trimester and at birth. CDC repeats only for those at risk.'],
    check: (p) => (p.pregnant ? v('do', 'Syphilis test at the first visit', 'All pregnant patients (A)') : p.hivRisk ? v('do', 'Syphilis test', 'At increased risk (A)') : null),
    src: ['uspstf-syph', 'uspstf-syph-preg', 'acog-syph'],
  },
  {
    id: 'ctng', name: 'Chlamydia and gonorrhea', domain: 'infection', org: 'USPSTF', grade: 'B', year: 2021, sex: 'F',
    who: 'Sexually active women ≤24, and older women at increased risk', what: 'NAAT (urine or swab)',
    bands: [{ from: 12, to: 24, grade: 'B', label: 'yearly', only: 'sexually active' }],
    traps: ['Men: I grade (no recommendation either way).', 'Chlamydia in pregnancy: test of cure 4 weeks after treatment.'],
    check: (p) => (!F(p) ? (p.sexActive ? v('info', 'Chlamydia/gonorrhea screening in men: insufficient evidence', 'Men (I)') : null) : p.sexActive && (p.age <= 24 || p.hivRisk) ? v('do', 'Chlamydia and gonorrhea NAAT', p.age <= 24 ? 'Sexually active, age ≤24 (B)' : 'At increased risk (B)') : null),
    src: ['uspstf-ctng', 'cdc-std'],
  },
  {
    id: 'ltbi', name: 'Latent tuberculosis', domain: 'infection', org: 'USPSTF', grade: 'B', year: 2023,
    who: 'Adults at increased risk (born in or lived in high-prevalence countries, shelters, prisons)', what: 'Interferon-gamma release assay or tuberculin skin test',
    src: ['uspstf-ltbi'],
  },

  // ───────────────────────── Behavior and mental health
  {
    id: 'depression', name: 'Depression', domain: 'behavior', org: 'USPSTF', grade: 'B', year: 2023,
    who: 'Adolescents 12–18 and all adults, including pregnant, postpartum and older adults', what: 'Validated tool such as PHQ-2 then PHQ-9',
    bands: [{ from: 12, to: 90, grade: 'B', label: 'screen' }],
    traps: ['No interval is set: screen anyone never screened, then use judgment.', 'Screening for suicide risk alone is an I grade, but ask when depression screens positive.', 'Under 12: I grade.'],
    check: (p) => (p.age >= 12 ? v('do', 'Depression screen (PHQ-2/PHQ-9)', p.age < 18 ? 'Age 12–18 (B)' : 'All adults (B)') : null),
    src: ['uspstf-dep', 'uspstf-dep-youth'],
  },
  {
    id: 'anxiety', name: 'Anxiety', domain: 'behavior', org: 'USPSTF', grade: 'B', year: 2023,
    who: 'Age 8–18, and adults up to 64 including pregnant and postpartum', what: 'Validated tool such as GAD-7',
    bands: [{ from: 8, to: 64, grade: 'B', label: 'screen' }, { from: 65, to: 90, grade: 'I', label: 'insufficient' }],
    check: (p) => (p.age <= 64 ? v('do', 'Anxiety screen (GAD-7)', 'Age 8–64 (B)') : v('info', 'Anxiety screening at 65+: evidence insufficient', 'Age 65+ (I)')),
    src: ['uspstf-anx', 'uspstf-anx-youth'],
  },
  {
    id: 'alcohol', name: 'Unhealthy alcohol use', domain: 'behavior', org: 'USPSTF', grade: 'B', year: 2018,
    who: 'Adults 18+, including pregnant', what: 'AUDIT-C or the single question, then brief counseling if positive',
    bands: [{ from: 18, to: 90, grade: 'B', label: 'screen + counsel' }],
    traps: ['Age 12–17: I grade.', 'Single question: “How many times in the past year have you had 5 (men) or 4 (women) or more drinks in a day?” One or more is positive.', 'The 2025–2030 Dietary Guidelines give no daily limit; avoid alcohol in pregnancy.'],
    check: (p) => (p.age >= 18 ? v('do', 'Alcohol screen (AUDIT-C), brief counseling if positive', 'All adults (B)') : null),
    src: ['uspstf-alcohol', 'niaaa-screen', 'dga'],
  },
  {
    id: 'drugs', name: 'Unhealthy drug use', domain: 'behavior', org: 'USPSTF', grade: 'B', year: 2020,
    who: 'Adults 18+, when diagnosis and treatment can be offered or referred', what: 'Ask about drug use with a validated question set',
    traps: ['Adolescents 12–17: I grade.'],
    check: (p) => (p.age >= 18 ? v('do', 'Ask about drug use', 'Adults, when care is available (B)') : null),
    src: ['uspstf-drug'],
  },
  {
    id: 'tobacco', name: 'Tobacco', domain: 'behavior', org: 'USPSTF', grade: 'A', year: 2021,
    who: 'All adults: ask. Smokers: counsel and offer medicine. Pregnant: counseling', what: 'Ask, advise, behavioral support and FDA-approved medicine (not in pregnancy)',
    traps: ['Pregnancy: behavioral support A; medicines I.', 'E-cigarettes for quitting: I.', 'School-aged youth: education to prevent starting (B).'],
    check: (p) =>
      p.smoke !== 'current'
        ? p.age < 18 ? v('do', 'Counsel to prevent tobacco use', 'School-aged youth (B)') : null
        : p.pregnant ? v('do', 'Behavioral quit support', 'Pregnant and smoking (A; medicines I)') : v('do', 'Quit support plus varenicline or combination NRT', 'Smokes now (A)'),
    src: ['uspstf-tobacco', 'uspstf-tobacco-youth'],
  },
  {
    id: 'ipv', name: 'Intimate partner violence', domain: 'behavior', org: 'USPSTF', grade: 'B', year: 2025, sex: 'F',
    who: 'Women of reproductive age, including pregnant and postpartum', what: 'Screen and refer those who screen positive to support services',
    traps: ['Screening older or vulnerable adults for abuse: I grade.'],
    check: (p) => (F(p) && p.age >= 12 && p.age <= 50 ? v('do', 'IPV screen', 'Woman of reproductive age (B)') : null),
    src: ['uspstf-ipv'],
  },

  // ───────────────────────── Aging and bone
  {
    id: 'osteo', name: 'Osteoporosis', domain: 'aging', org: 'USPSTF', grade: 'B', year: 2025,
    who: 'Women 65+; younger postmenopausal women with a risk factor and high score on a risk tool', what: 'DXA (hip and spine)',
    bands: [{ from: 65, to: 90, grade: 'B', label: 'DXA', only: 'women' }],
    traps: ['Under 65: risk factor first, then a tool like FRAX, then DXA if the score is high.', 'Men: I grade.', 'No repeat interval is set; repeating within 4–8 years did not improve prediction.'],
    check: (p) => (!F(p) ? (p.age >= 65 ? v('info', 'Osteoporosis screening in men: evidence insufficient', 'Men (I)') : null) : p.age >= 65 ? v('do', 'DXA scan', 'Woman 65+ (B)') : p.boneRisk ? v('do', 'Fracture risk tool (FRAX), then DXA if high', 'Postmenopausal <65 with a risk factor (B)') : null),
    src: ['uspstf-osteo', 'bhof'],
  },
  {
    id: 'falls', name: 'Falls', domain: 'aging', org: 'USPSTF', grade: 'B', year: 2024,
    who: 'Adults 65+ at increased risk of falls', what: 'Exercise (B); multifactorial assessment and plan selectively (C)',
    traps: ['Find risk with three questions: fallen in the past year? unsteady? worried about falling?', 'Vitamin D does not prevent falls (draft D).'],
    check: (p) => (p.age >= 65 && p.fallRisk ? v('do', 'Exercise program (gait, balance, strength)', 'Age 65+ at fall risk (B)') : null),
    src: ['uspstf-falls', 'steadi'],
  },
  {
    id: 'vitd', name: 'Vitamin D and calcium', domain: 'aging', org: 'USPSTF', grade: 'D', year: 2018,
    who: 'Community-dwelling postmenopausal women (final) and adults 60+ (draft)', what: 'Do not supplement to prevent fractures or falls',
    status: 'A 2024 draft extends the D to vitamin D for falls and to men 60+. In finalization.',
    traps: ['This is about prevention in people without deficiency or osteoporosis. Treat deficiency and osteoporosis as usual.', 'Screening for vitamin D deficiency: I grade.'],
    check: (p) => (p.age >= 60 || (F(p) && p.age >= 50) ? v('avoid', 'No vitamin D or calcium to prevent fractures or falls', 'Community-dwelling older adult (D)') : null),
    src: ['uspstf-vitd', 'uspstf-vitd-draft', 'uspstf-vitd-screen'],
  },
  {
    id: 'hearing', name: 'Hearing loss', domain: 'aging', org: 'USPSTF', grade: 'I', year: 2021,
    who: 'Adults 50+ without symptoms', what: 'Evidence insufficient; act on any complaint',
    src: ['uspstf-hearing'],
  },

  // ───────────────────────── Pregnancy (planner rows; details on the pregnancy page)
  {
    id: 'folic', name: 'Folic acid', domain: 'pregnancy', org: 'USPSTF', grade: 'A', year: 2023, sex: 'F',
    who: 'Anyone who could become pregnant', what: '0.4–0.8 mg daily from at least 1 month before conception through 2–3 months of pregnancy',
    traps: ['A prior pregnancy with a neural tube defect needs 4 mg daily (CDC), not 0.4–0.8 mg.'],
    check: (p) => (F(p) && p.age >= 12 && p.age <= 50 ? v('do', 'Folic acid 0.4–0.8 mg daily', p.pregnant ? 'Pregnant (A)' : 'Could become pregnant (A)') : null),
    src: ['uspstf-folic', 'cdc-folic'],
  },
  {
    id: 'asa-pe', name: 'Aspirin for preeclampsia', domain: 'pregnancy', org: 'USPSTF', grade: 'B', year: 2021, sex: 'F',
    who: 'Pregnant with ≥1 high-risk factor (or consider with ≥2 moderate)', what: 'Aspirin 81 mg daily after 12 weeks',
    check: (p) => (p.pregnant ? v('do', 'Check preeclampsia risk; aspirin 81 mg after 12 wk if high', 'Pregnant (B if high risk)') : null),
    src: ['uspstf-asa-pe'],
  },
  {
    id: 'hdp', name: 'BP in pregnancy', domain: 'pregnancy', org: 'USPSTF', grade: 'B', year: 2023, sex: 'F',
    who: 'All pregnant people', what: 'Blood pressure at every visit through pregnancy',
    check: (p) => (p.pregnant ? v('do', 'BP at every prenatal visit', 'Pregnant (B)') : null),
    src: ['uspstf-hdp'],
  },
  {
    id: 'gdm', name: 'Gestational diabetes', domain: 'pregnancy', org: 'USPSTF', grade: 'B', year: 2021, sex: 'F',
    who: 'Pregnant, at 24 weeks or later', what: 'One-step 75 g OGTT or two-step 50 g then 100 g',
    traps: ['Before 24 weeks: I grade for GDM screening. Patients with risk factors are tested early for diabetes that predates pregnancy.'],
    check: (p) => (p.pregnant ? v('do', 'GDM test at 24–28 weeks', 'Pregnant (B)') : null),
    src: ['uspstf-gdm', 'acog-gdm', 'ada-preg'],
  },
  {
    id: 'pnd', name: 'Perinatal depression', domain: 'pregnancy', org: 'USPSTF', grade: 'B', year: 2019, sex: 'F',
    who: 'Pregnant and postpartum people at increased risk', what: 'Provide or refer to counseling (CBT or interpersonal therapy)',
    check: (p) => (p.pregnant ? v('do', 'Screen for depression and anxiety; counseling if at risk', 'Pregnant (ACOG; USPSTF B)') : null),
    src: ['uspstf-pnd', 'acog-mh'],
  },
  {
    id: 'bf', name: 'Breastfeeding support', domain: 'pregnancy', org: 'USPSTF', grade: 'B', year: 2025, sex: 'F',
    who: 'Pregnant and postpartum adolescents and adults', what: 'Counseling or referral to support breastfeeding',
    check: (p) => (p.pregnant ? v('do', 'Breastfeeding support', 'Pregnant (B)') : null),
    src: ['uspstf-bf'],
  },

  // ───────────────────────── Children (map rows; visit-by-visit on the well-child page)
  { id: 'caries', name: 'Fluoride (under 5)', domain: 'child', org: 'USPSTF', grade: 'B', year: 2021, who: 'Children from first tooth to age 5', what: 'Fluoride varnish (every 3–6 months by risk); oral fluoride from 6 months if water is low in fluoride', bands: [{ from: 0, to: 5, grade: 'B', label: 'varnish' }], src: ['uspstf-caries', 'aap-periodicity'] },
  { id: 'vision', name: 'Vision (3–5 y)', domain: 'child', org: 'USPSTF', grade: 'B', year: 2017, who: 'Children 3–5', what: 'Vision screening at least once', bands: [{ from: 3, to: 5, grade: 'B', label: 'at least once' }], src: ['uspstf-vision'] },
  { id: 'bmi-kids', name: 'High BMI (6+)', domain: 'child', org: 'USPSTF', grade: 'B', year: 2024, who: 'Children 6+ with BMI ≥95th percentile', what: 'Intensive behavioral program, ≥26 contact hours', bands: [{ from: 6, to: 17, grade: 'B', label: '≥26 h program', only: 'BMI ≥95th pct' }], traps: ['AAP 2023 adds: offer medicine from 12 and refer for surgery evaluation from 13 with severe obesity.'], src: ['uspstf-obesity-kids', 'aap-obesity'] },
  { id: 'ocular', name: 'Newborn eye prophylaxis', domain: 'child', org: 'USPSTF', grade: 'A', year: 2019, who: 'All newborns', what: 'Topical antibiotic to prevent gonococcal ophthalmia', bands: [{ from: 0, to: 0, grade: 'A', label: 'at birth' }], src: ['uspstf-ocular'] },
];

export const REC: Record<string, Rec> = Object.fromEntries(RECS.map((r) => [r.id, r]));

export const DOMAINS: { id: Domain; name: string; hue: number }[] = [
  { id: 'cancer', name: 'Cancer', hue: 330 },
  { id: 'cardio', name: 'Heart and metabolism', hue: 0 },
  { id: 'infection', name: 'Infections', hue: 200 },
  { id: 'behavior', name: 'Behavior and mental health', hue: 265 },
  { id: 'aging', name: 'Bone and aging', hue: 35 },
  { id: 'pregnancy', name: 'Pregnancy', hue: 300 },
  { id: 'child', name: 'Children', hue: 150 },
];

/** Grades that are recommendations against, or where evidence is insufficient: worth knowing so you do NOT do them. */
export const AVOID_LIST: { text: string; grade: 'D' | 'I'; src: string[] }[] = [
  { text: 'Cervical screening under 21, after 65 with adequate history, or after hysterectomy for benign disease', grade: 'D', src: ['uspstf-cervical'] },
  { text: 'PSA screening at 70+', grade: 'D', src: ['uspstf-prostate'] },
  { text: 'Starting aspirin for primary prevention at 60+', grade: 'D', src: ['uspstf-aspirin'] },
  { text: 'AAA screening in women who never smoked', grade: 'D', src: ['uspstf-aaa'] },
  { text: 'Vitamin D and calcium to prevent fractures in community-dwelling postmenopausal women', grade: 'D', src: ['uspstf-vitd'] },
  { text: 'Suicide risk screening on its own (adults and youth)', grade: 'I', src: ['uspstf-dep', 'uspstf-dep-youth'] },
  { text: 'Hearing screening at 50+ without symptoms', grade: 'I', src: ['uspstf-hearing'] },
  { text: 'Vitamin D deficiency screening', grade: 'I', src: ['uspstf-vitd-screen'] },
  { text: 'Food insecurity screening', grade: 'I', src: ['uspstf-food'] },
  { text: 'BP screening in children and adolescents', grade: 'I', src: ['uspstf-bp-kids'] },
  { text: 'Supplemental ultrasound or MRI for dense breasts', grade: 'I', src: ['uspstf-breast'] },
  { text: 'Iron screening and routine iron supplements in pregnancy', grade: 'I', src: ['uspstf-iron-preg'] },
];

export const GRADE_INFO: Record<string, { name: string; meaning: string; action: string; color: string }> = {
  A: { name: 'A', meaning: 'High certainty that the net benefit is substantial.', action: 'Offer or provide it.', color: '152 70% 38%' },
  B: { name: 'B', meaning: 'High certainty of moderate benefit, or moderate certainty of moderate to substantial benefit.', action: 'Offer or provide it.', color: '170 60% 38%' },
  C: { name: 'C', meaning: 'At least moderate certainty that the net benefit is small.', action: 'Offer selectively, by judgment and the patient’s preferences.', color: '42 90% 45%' },
  D: { name: 'D', meaning: 'Moderate or high certainty of no net benefit, or harms outweigh benefits.', action: 'Discourage it.', color: '0 72% 50%' },
  I: { name: 'I', meaning: 'Evidence is lacking, poor or conflicting.', action: 'If offered, the patient should know the balance is unclear.', color: '220 9% 55%' },
  Rec: { name: 'Rec', meaning: 'Recommended by another body (CDC, ACOG, AAP, ADA or ACC/AHA).', action: 'Follow that body’s rule.', color: '210 80% 50%' },
};
