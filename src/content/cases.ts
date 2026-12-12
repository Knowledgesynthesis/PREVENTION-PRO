import type { CaseFile } from './types';

export const CASES: CaseFile[] = [
  {
    id: 'annual-52f', topic: 'cancer', title: 'The overdue annual visit',
    patient: '52-year-old woman, last visit 6 years ago. Smoked 1 pack a day from 20 to 45. BMI 29. BP 136/84 today.',
    steps: [
      {
        prompt: 'Which cancer screens are due today?',
        data: [{ label: 'Pack-years', value: '25' }, { label: 'Quit', value: '7 years ago' }, { label: 'Last Pap', value: '2019, normal' }],
        choices: [
          { text: 'Mammogram, colorectal screening, cervical screening and low-dose lung CT', correct: true, feedback: 'Right. 25 pack-years and quit within 15 years makes her lung-eligible; the other three are routine at 52.' },
          { text: 'Mammogram, colorectal and cervical only', feedback: 'She has 25 pack-years and quit 7 years ago, so yearly lung CT applies (50–80, ≥20 pack-years, quit ≤15 years).' },
          { text: 'Mammogram and Pap only', feedback: 'Colorectal screening starts at 45, and she qualifies for lung CT.' },
        ],
      },
      {
        prompt: 'Her BP is 136/84. What next?',
        choices: [
          { text: 'Start an antihypertensive today', feedback: 'Confirm first. Office readings alone overdiagnose.' },
          { text: 'Home BP readings to confirm before labeling hypertension', correct: true, feedback: 'Yes. Confirm outside the office (A). 136/84 would be stage 1 if confirmed.' },
          { text: 'Normal: recheck in 3–5 years', feedback: '136/84 is stage 1 range (130–139 or 80–89).' },
        ],
      },
      {
        prompt: 'She also has BMI 29. Glucose test?',
        choices: [
          { text: 'A1C or fasting glucose; repeat every 3 years if normal', correct: true, feedback: 'Age 35–70 with overweight: screen (B).' },
          { text: 'Not needed without symptoms', feedback: 'Screening is for people without symptoms; she qualifies by age and BMI.' },
          { text: 'Only an oral glucose tolerance test is valid', feedback: 'A1C, fasting glucose or OGTT are all acceptable.' },
        ],
      },
    ],
    takeaway: 'Run the checklist by age, sex and risk: four cancer screens, BP confirmed at home, glucose every 3 years. Pack-years and years since quitting decide lung CT.',
    src: ['uspstf-lung', 'uspstf-breast', 'uspstf-crc', 'uspstf-cervical', 'uspstf-htn', 'uspstf-dm'],
  },
  {
    id: 'fit-positive', topic: 'cancer', title: 'The positive stool test',
    patient: '63-year-old man. FIT positive 2 weeks ago. He feels fine and would rather “just repeat the test.”',
    steps: [
      {
        prompt: 'What do you advise?',
        choices: [
          { text: 'Repeat FIT; if negative, no colonoscopy', feedback: 'A negative repeat does not cancel a positive result. The screening benefit depends on colonoscopy.' },
          { text: 'Colonoscopy, without long delay', correct: true, feedback: 'Yes. In a large cohort, waiting 10 months or more was linked to more cancers and more advanced stage.' },
          { text: 'CT colonography instead', feedback: 'After a positive stool test the follow-up is colonoscopy, which can also remove lesions.' },
        ],
      },
      {
        prompt: 'He asks how long he can wait.',
        choices: [
          { text: 'Up to 2 years is fine', feedback: 'Risk rises with delays beyond about 9–10 months.' },
          { text: 'Ideally within 3–6 months, and not past about 9 months', correct: true, feedback: 'Aim for 3–6 months. Delays of 9–10 months or more are linked to more cancers and later stage.' },
          { text: 'It must be within 48 hours', feedback: 'It is not an emergency, but it should not be delayed.' },
        ],
      },
    ],
    takeaway: 'A stool test is the first half of a two-step screen. The second half is a colonoscopy, ideally within 3–6 months.',
    src: ['uspstf-crc', 'corley', 'forbes', 'afp-fit'],
  },
  {
    id: 'statin-56m', topic: 'cardio', title: 'Two risk scores, one patient',
    patient: '56-year-old man with treated hypertension, LDL 142 mg/dL, nonsmoker. PCE 10-year risk 11%. PREVENT 10-year risk 6%.',
    steps: [
      {
        prompt: 'Under USPSTF, what is his statin recommendation?',
        choices: [
          { text: 'B: start a statin', correct: true, feedback: 'Age 40–75, a risk factor (hypertension) and PCE ≥10%.' },
          { text: 'C: shared decision', feedback: 'C is for 7.5–<10%. He is at 11%.' },
          { text: 'I: insufficient', feedback: 'I applies to starting at 76 and older.' },
        ],
      },
      {
        prompt: 'Under the 2026 ACC/AHA guideline his PREVENT risk is 6%. How do the two fit together?',
        choices: [
          { text: 'They contradict each other, so do nothing', feedback: 'Both favor a statin discussion; they use different calculators and cut-offs.' },
          { text: 'PREVENT gives lower numbers, so its bands are lower; 5–10% favors a statin too', correct: true, feedback: 'Right. PREVENT 5–10% is intermediate risk, where a statin is reasonable after a talk.' },
          { text: 'Only PREVENT counts now', feedback: 'USPSTF still uses PCE. Know which tool a cut-off belongs to.' },
        ],
      },
      {
        prompt: 'He asks about aspirin too.',
        choices: [
          { text: 'Start 81 mg', feedback: 'Aspirin for primary prevention at 40–59 is a C: only after weighing bleeding risk.' },
          { text: 'Shared decision; reasonable to skip if bleeding risk is not low', correct: true, feedback: 'Yes. And from 60 he should not start (D).' },
          { text: 'Aspirin replaces the statin', feedback: 'No. They are separate decisions.' },
        ],
      },
    ],
    takeaway: 'Name the calculator before you name the cut-off. PCE 10% (USPSTF) and PREVENT 5% (ACC/AHA) can describe the same patient.',
    src: ['uspstf-statin', 'acc-lipid', 'uspstf-aspirin'],
  },
  {
    id: 'prep-24', topic: 'infection', title: 'Starting PrEP',
    patient: '24-year-old woman. Partner has HIV with unknown viral load. Treated for chlamydia 3 months ago. Weight 60 kg.',
    steps: [
      {
        prompt: 'Does she meet PrEP criteria?',
        choices: [
          { text: 'Yes: partner with HIV and a recent bacterial STI', correct: true, feedback: 'Either alone is an indication.' },
          { text: 'No: PrEP is mainly for men', feedback: 'PrEP is for anyone at increased risk (A).' },
          { text: 'Only if the partner’s viral load is detectable', feedback: 'Unknown viral load counts as risk.' },
        ],
      },
      {
        prompt: 'Which option does not fit her exposure?',
        choices: [
          { text: 'TDF/FTC daily', feedback: 'TDF/FTC is studied for vaginal exposure.' },
          { text: 'TAF/FTC daily', correct: true, feedback: 'Right. TAF/FTC was not studied for receptive vaginal sex.' },
          { text: 'Lenacapavir every 6 months', feedback: 'Lenacapavir is an option for women (PURPOSE 1).' },
        ],
      },
      {
        prompt: 'Before starting, which tests?',
        choices: [
          { text: 'HIV test; also HBV status, kidney function, STI and pregnancy tests', correct: true, feedback: 'Yes. Rule out HIV first, and check HBV because stopping tenofovir can flare hepatitis B.' },
          { text: 'None: start today, test later', feedback: 'Same-day start is fine, but an HIV test comes first.' },
          { text: 'CD4 count', feedback: 'CD4 is for people with HIV, not PrEP.' },
        ],
      },
    ],
    takeaway: 'Indication, product matched to exposure, HIV test before every start and every injection.',
    src: ['uspstf-prep', 'mmwr-prep'],
  },
  {
    id: 'tobacco-48', topic: 'behavior', title: 'Ready to quit, sort of',
    patient: '48-year-old man, 20 cigarettes a day, first one within 10 minutes of waking. Depression, stable on sertraline. eGFR 85.',
    steps: [
      {
        prompt: 'Which first-line medicine has the strongest evidence for him?',
        choices: [
          { text: 'Varenicline', correct: true, feedback: 'Varenicline beats the patch and bupropion (ATS 2020), including in psychiatric illness (EAGLES).' },
          { text: 'Bupropion', feedback: 'Second-line. It also adds to his antidepressant load.' },
          { text: 'E-cigarettes', feedback: 'USPSTF: I for cessation. ATS prefers varenicline.' },
        ],
      },
      {
        prompt: 'He asks if varenicline is dangerous for his mood.',
        choices: [
          { text: 'Yes, it carries a boxed warning', feedback: 'The boxed warning was removed in 2016 after EAGLES.' },
          { text: 'EAGLES found no significant rise in serious neuropsychiatric events, including in people with psychiatric illness', correct: true, feedback: 'Right. Still ask about mood changes at follow-up.' },
          { text: 'It is contraindicated with SSRIs', feedback: 'No such contraindication.' },
        ],
      },
      {
        prompt: 'He prefers nicotine replacement. Which combination?',
        choices: [
          { text: '21 mg patch plus 4 mg gum or lozenge as needed', correct: true, feedback: 'Over 10 cigarettes a day: 21 mg patch. First cigarette within 30 minutes: 4 mg short-acting form.' },
          { text: '14 mg patch plus 2 mg gum', feedback: '14 mg is for 10 or fewer cigarettes a day; 2 mg is for a first cigarette after 30 minutes.' },
          { text: 'Patch alone', feedback: 'Combination NRT works better than a single form.' },
        ],
      },
    ],
    takeaway: 'Varenicline first (ATS); combination NRT is the other first-line choice (ACC). Dose NRT by cigarettes per day and time to first cigarette.',
    src: ['ats-tob', 'eagles', 'lbl-varenicline', 'lbl-patch', 'lbl-gum', 'acc-tob'],
  },
  {
    id: 'bone-60', topic: 'aging', title: 'Bone density at 60',
    patient: '60-year-old woman, menopause at 51. Mother broke a hip at 70. Smokes. BMI 21.',
    steps: [
      {
        prompt: 'She is under 65. Screen?',
        choices: [
          { text: 'No: screening starts at 65', feedback: 'Postmenopausal women under 65 with risk factors can qualify.' },
          { text: 'Use a risk tool such as FRAX; DXA if the score is high', correct: true, feedback: 'Yes (B). She has several risk factors.' },
          { text: 'DXA every 2 years', feedback: 'USPSTF sets no repeat interval.' },
        ],
      },
      {
        prompt: 'DXA: femoral neck T-score -2.1. FRAX major 18%, hip 3.2%.',
        data: [{ label: 'T-score', value: '-2.1', flag: 'low' }, { label: 'FRAX major', value: '18%' }, { label: 'FRAX hip', value: '3.2%', flag: 'high' }],
        choices: [
          { text: 'Low bone mass: lifestyle only', feedback: 'Hip FRAX ≥3% with low bone mass meets the treatment threshold.' },
          { text: 'Treat: low bone mass with FRAX hip ≥3%', correct: true, feedback: 'Right (BHOF). Major 18% is below 20%, but the hip threshold is met.' },
          { text: 'Osteoporosis by T-score', feedback: 'Osteoporosis by T-score is -2.5 or lower.' },
        ],
      },
      {
        prompt: 'She asks about vitamin D and calcium tablets to prevent fractures.',
        choices: [
          { text: 'They are the treatment', feedback: 'Supplements support drug therapy when intake is low; they do not replace it.' },
          { text: 'As prevention alone in healthy women they do not work (D); with treatment, make sure intake is adequate', correct: true, feedback: 'Yes. The D is about prevention in community-dwelling women without osteoporosis.' },
        ],
      },
    ],
    takeaway: 'Under 65: risk factor, risk tool, then DXA. Treat by T-score or by FRAX with low bone mass.',
    src: ['uspstf-osteo', 'bhof', 'uspstf-vitd'],
  },
  {
    id: 'falls-79', topic: 'aging', title: 'A fall in the kitchen',
    patient: '79-year-old man fell once last spring. Walks without a cane, takes 6 medicines, including zolpidem.',
    steps: [
      {
        prompt: 'Is he at increased fall risk?',
        choices: [
          { text: 'Yes: he fell in the past year', correct: true, feedback: 'Any yes to the three STEADI questions marks increased risk.' },
          { text: 'No: one fall without injury does not count', feedback: 'Any fall in the past year counts.' },
        ],
      },
      {
        prompt: 'What has the best evidence?',
        choices: [
          { text: 'Vitamin D', feedback: 'Vitamin D does not prevent falls.' },
          { text: 'Exercise: gait, balance and strength training', correct: true, feedback: 'B. A multifactorial plan (C) can add medication review, for example stopping zolpidem.' },
          { text: 'Hip protectors', feedback: 'Not part of the USPSTF recommendation.' },
        ],
      },
    ],
    takeaway: 'Ask three questions; prescribe exercise; review sedating medicines.',
    src: ['uspstf-falls', 'steadi'],
  },
  {
    id: 'vax-2mo', topic: 'vaccines', title: 'The late 2-month visit',
    patient: 'Infant is 15 weeks 3 days old, born at term in mid-October. No vaccines yet except hepatitis B at birth. Mother had no RSV vaccine.',
    steps: [
      {
        prompt: 'Rotavirus vaccine today?',
        choices: [
          { text: 'Yes, start RV1', feedback: 'The first dose cannot be given at 15 weeks 0 days or later.' },
          { text: 'No: too late to start the series', correct: true, feedback: 'Right. Do not start at 15 weeks 0 days or later.' },
          { text: 'Give one dose only', feedback: 'No dose: the start window has closed.' },
        ],
      },
      {
        prompt: 'It is late January. RSV antibody?',
        data: [{ label: 'Weight', value: '6.1 kg' }],
        choices: [
          { text: 'Nirsevimab 50 mg', feedback: '50 mg is for infants under 5 kg.' },
          { text: 'Nirsevimab 100 mg (or clesrovimab 105 mg)', correct: true, feedback: 'Under 8 months, in season, mother not vaccinated, 5 kg or more.' },
          { text: 'Not needed after 3 months', feedback: 'Infants under 8 months entering or in their first season qualify.' },
        ],
      },
      {
        prompt: 'Other vaccines today?',
        choices: [
          { text: 'DTaP, Hib, IPV, PCV and hepatitis B dose 2', correct: true, feedback: 'Catch up the 2-month vaccines now; the minimum interval to the next doses is 4 weeks.' },
          { text: 'Wait until 4 months and give everything then', feedback: 'Never delay a due vaccine to “sync up”.' },
        ],
      },
    ],
    takeaway: 'Rotavirus has a hard start window (before 15 weeks). RSV antibody dose depends on weight.',
    src: ['cdc-child-notes', 'mmwr-rsv-infant', 'lbl-nirsevimab'],
  },
  {
    id: 'adult-vax-62', topic: 'vaccines', title: 'Catching up at 62',
    patient: '62-year-old woman with type 2 diabetes and kidney disease. Had Zostavax at 60. No pneumococcal or RSV vaccine.',
    steps: [
      {
        prompt: 'Shingrix?',
        choices: [
          { text: 'Not needed: she had Zostavax', feedback: 'Give RZV regardless of prior Zostavax, at least 8 weeks later.' },
          { text: '2 doses, 2–6 months apart', correct: true, feedback: 'Yes, from 50 regardless of past Zostavax or shingles.' },
        ],
      },
      {
        prompt: 'Pneumococcal?',
        choices: [
          { text: 'PCV20 or PCV21 once', correct: true, feedback: 'All adults 50+ not previously vaccinated.' },
          { text: 'Wait until 65', feedback: 'The age moved to 50 in 2024.' },
        ],
      },
      {
        prompt: 'RSV vaccine?',
        choices: [
          { text: 'One dose: 50–74 at increased risk', correct: true, feedback: 'Diabetes with kidney disease puts her at increased risk.' },
          { text: 'Wait until 75', feedback: '75+ get it routinely; 50–74 get it if at increased risk.' },
          { text: 'Yearly', feedback: 'One dose; no repeat.' },
        ],
      },
    ],
    takeaway: 'Age 50 is now a vaccine milestone: Shingrix, pneumococcal, and RSV if at increased risk.',
    src: ['cdc-adult-notes', 'cdc-shingles', 'cdc-rsv'],
  },
  {
    id: 'preg-first', topic: 'pregnancy', title: 'First prenatal visit at 9 weeks',
    patient: '34-year-old, second pregnancy. Chronic hypertension on labetalol. BMI 31. Rh-negative. Vaccinated for hepatitis B.',
    steps: [
      {
        prompt: 'Which infection tests today?',
        choices: [
          { text: 'HIV, syphilis, HBsAg and HCV', correct: true, feedback: 'All four in every pregnancy, even after vaccination or past negatives.' },
          { text: 'HIV and syphilis only; she is vaccinated for HBV', feedback: 'HBsAg is still tested in every pregnancy.' },
          { text: 'None until 28 weeks', feedback: 'These belong at the first visit.' },
        ],
      },
      {
        prompt: 'Aspirin?',
        choices: [
          { text: '81 mg daily from 12 weeks', correct: true, feedback: 'Chronic hypertension is a high-risk factor on its own.' },
          { text: 'Only if she had preeclampsia before', feedback: 'Any single high-risk factor is enough.' },
          { text: 'Aspirin is avoided in pregnancy', feedback: 'Low-dose aspirin is B for those at high risk.' },
        ],
      },
      {
        prompt: 'Diabetes testing?',
        choices: [
          { text: 'Test now for pre-existing diabetes, then GDM test at 24–28 weeks if normal', correct: true, feedback: 'BMI ≥25 plus another risk factor (hypertension) warrants early testing for pre-existing diabetes.' },
          { text: 'Only at 24–28 weeks', feedback: 'She has risk factors for undiagnosed type 2 diabetes.' },
        ],
      },
      {
        prompt: 'Rh-negative. Plan?',
        choices: [
          { text: 'RhIG 300 mcg at about 28 weeks and within 72 h of birth if baby is Rh-positive', correct: true, feedback: 'Plus after bleeding, trauma or procedures.' },
          { text: 'RhIG now and monthly', feedback: 'Routine dose is at 28 weeks.' },
        ],
      },
    ],
    takeaway: 'First visit: four infection tests every time, aspirin by risk factor, early diabetes test by risk, Rh plan.',
    src: ['uspstf-hiv', 'uspstf-syph-preg', 'uspstf-hbv-preg', 'mmwr-hcv', 'uspstf-asa-pe', 'acog-gdm', 'ada-preg', 'acog-rh'],
  },
  {
    id: 'teen-15', topic: 'child', title: 'The 15-year-old physical',
    patient: '15-year-old girl, sports physical. Had DTaP and MMR series, nothing since age 6. Vaccines up to date through the 4–6 year visit, nothing since. Sexually active. Vapes daily.',
    steps: [
      {
        prompt: 'Vaccines today?',
        choices: [
          { text: 'Tdap, MenACWY, HPV dose 1, flu', correct: true, feedback: 'All catch-up doses. Starting HPV at 15 means 3 doses.' },
          { text: 'Tdap only', feedback: 'MenACWY and HPV are also due.' },
          { text: 'HPV 2 doses', feedback: 'Starting at 15 or older: 3 doses (0, 1–2, 6 months).' },
        ],
      },
      {
        prompt: 'Screening?',
        choices: [
          { text: 'Depression and anxiety screening, chlamydia and gonorrhea NAAT', correct: true, feedback: 'Depression from 12, anxiety from 8, CT/NG if sexually active and ≤24.' },
          { text: 'Pap test', feedback: 'Cervical screening starts at 21.' },
          { text: 'Nothing; she has no symptoms', feedback: 'These screens are for people without symptoms.' },
        ],
      },
      {
        prompt: 'Vaping?',
        choices: [
          { text: 'Brief counseling and cessation support, with confidential time', correct: true, feedback: 'Ask with the parent out of the room. Medicines for youth cessation have limited evidence.' },
          { text: 'Varenicline', feedback: 'Not studied enough in adolescents to recommend routinely.' },
        ],
      },
    ],
    takeaway: 'Teen visits are catch-up visits: vaccines, mood screens, STI screens, substance use, with confidential time.',
    src: ['cdc-child-notes', 'uspstf-dep-youth', 'uspstf-anx-youth', 'uspstf-ctng', 'uspstf-cervical', 'uspstf-tobacco-youth'],
  },
];

export const CASE: Record<string, CaseFile> = Object.fromEntries(CASES.map((c) => [c.id, c]));
