// Prenatal and postpartum prevention timeline. Weeks: negative = before conception; 40+ = after birth (40 = delivery).

export type PregKind = 'test' | 'med' | 'vax' | 'talk';

export interface PregItem {
  id: string;
  title: string;
  from: number;
  to: number;
  kind: PregKind;
  /** the rule, with numbers */
  detail: string;
  /** where bodies disagree or a common mistake */
  note?: string;
  /** shown when the item was not confirmed in a primary source this cycle */
  unconfirmed?: boolean;
  src: string[];
}

export const PREG_KIND: Record<PregKind, { label: string; hue: number }> = {
  test: { label: 'Test or screen', hue: 200 },
  med: { label: 'Medicine', hue: 330 },
  vax: { label: 'Vaccine', hue: 150 },
  talk: { label: 'Counsel or plan', hue: 40 },
};

export const PREG_PHASES = [
  { from: -12, to: -1, name: 'Before pregnancy' },
  { from: 0, to: 13, name: 'First trimester' },
  { from: 14, to: 27, name: 'Second trimester' },
  { from: 28, to: 39, name: 'Third trimester' },
  { from: 40, to: 52, name: 'Birth and postpartum' },
];

export const PREG: PregItem[] = [
  { id: 'folic', title: 'Folic acid', from: -12, to: 12, kind: 'med', detail: '0.4–0.8 mg daily, from at least 1 month before conception through the first 2–3 months. After a pregnancy affected by a neural tube defect: 4 mg daily from 1 month before trying through the first 3 months.', note: 'Most unplanned pregnancies miss the start, which is why the rule covers anyone who could become pregnant.', src: ['uspstf-folic', 'cdc-folic'] },
  { id: 'carrier', title: 'Carrier screening', from: -12, to: 13, kind: 'test', detail: 'Offer cystic fibrosis, spinal muscular atrophy and hemoglobinopathy screening (CBC, with hemoglobin electrophoresis if indicated) to everyone, ideally before pregnancy. Fragile X if family history or premature ovarian insufficiency.', note: 'ACOG’s carrier screening opinion is from 2017; ACMG (2021) recommends a broader panel.', src: ['acog-carrier'] },
  { id: 'firstvisit', title: 'First visit labs', from: 6, to: 13, kind: 'test', detail: 'ABO, Rh D and antibody screen; CBC; HBsAg (triple panel if never screened); HCV antibody; HIV (opt-out); syphilis; chlamydia and gonorrhea if under 25 or at risk; rubella immunity and urine culture.', note: 'HBsAg and HCV are repeated in every pregnancy, even if vaccinated or tested before. Urine culture at the first visit or 12–16 weeks, whichever is earlier (USPSTF B). Rubella non-immune: MMR after birth, not during pregnancy.', src: ['acog-rh', 'mmwr-hbv', 'mmwr-hcv', 'uspstf-hiv', 'uspstf-syph-preg', 'cdc-std', 'uspstf-asb', 'cdc-rubella-preg'] },
  { id: 'mh', title: 'Depression, anxiety, IPV, substance use', from: 6, to: 52, kind: 'talk', detail: 'Screen for depression and anxiety (EPDS or PHQ-9, GAD-7) at the first visit, later in pregnancy and at postpartum visits. Screen for intimate partner violence. Ask about tobacco, alcohol, cannabis and other drugs. Refer those at increased risk of depression to counseling.', note: 'ACOG 2023 replaced “screen at least once” with repeated screening.', src: ['acog-mh', 'uspstf-pnd', 'uspstf-ipv', 'uspstf-tobacco', 'acog-cannabis'] },
  { id: 'early-dm', title: 'Early diabetes test if at risk', from: 6, to: 15, kind: 'test', detail: 'Patients with risk factors (for example BMI ≥25, or ≥23 if Asian, plus another risk factor, or prior GDM): test for diabetes that predates pregnancy at the start of care. ADA 2026: test before 15 weeks.', note: 'ACOG (2024) does not recommend routine early screening for gestational diabetes; this test looks for pre-existing diabetes.', src: ['acog-gdm', 'ada-preg'] },
  { id: 'aneuploidy', title: 'Aneuploidy screening offer', from: 10, to: 22, kind: 'test', detail: 'Offer screening (cell-free DNA is an option at any age or risk) and diagnostic testing to everyone in each pregnancy.', src: ['acog-aneuploidy'] },
  { id: 'rh-early', title: 'Rh before 12 weeks', from: 0, to: 12, kind: 'med', detail: 'Abortion or pregnancy loss before 12 weeks 0 days: ACOG (2024) suggests forgoing routine Rh testing and RhIG; SMFM disagrees and offers it. If given: at least 50 mcg (300 mcg if 50 mcg is unavailable).', note: 'Bodies disagree here. Know both positions.', src: ['acog-rh-cpu', 'acog-rh', 'aabb-rhig', 'asrm-rh'] },
  { id: 'aspirin', title: 'Low-dose aspirin', from: 12, to: 40, kind: 'med', detail: '81 mg daily after 12 weeks for ≥1 high-risk factor: prior preeclampsia, multifetal gestation, chronic hypertension, type 1 or 2 diabetes, kidney disease, autoimmune disease (lupus, antiphospholipid syndrome). Consider with ≥2 moderate factors: first pregnancy, BMI >30, mother or sister with preeclampsia, Black race (from social factors), low income, age ≥35, IVF, prior low-birthweight or adverse outcome, >10 years since last pregnancy.', note: 'ACOG: start between 12 and 28 weeks, ideally before 16, and continue daily until delivery. Doses above 81 mg are not supported.', src: ['uspstf-asa-pe', 'acog-asa'] },
  { id: 'bp', title: 'Blood pressure', from: 6, to: 52, kind: 'test', detail: 'Measure at every visit. After birth: check within 72 hours for severe hypertension and within 7–10 days for other hypertensive disorders. After pregnancy hypertension, check at least yearly afterwards.', src: ['uspstf-hdp', 'acog-pp', 'aha-bp'] },
  { id: 'anatomy', title: 'Anatomy ultrasound', from: 18, to: 22, kind: 'test', detail: 'Standard fetal anatomy scan at 18–22 weeks; ACOG calls 18–20 weeks the best time. Dating is most accurate with a first-trimester crown-rump length.', src: ['acog-aneuploidy', 'acog-us'] },
  { id: 'gdm', title: 'Gestational diabetes test', from: 24, to: 28, kind: 'test', detail: 'One-step: 75 g fasting OGTT (1 abnormal value). Two-step: 50 g non-fasting screen, then 100 g 3-hour OGTT if positive (2 abnormal values). Neither is preferred by USPSTF.', src: ['uspstf-gdm', 'ada-preg'] },
  { id: 'cbc2', title: 'Repeat CBC', from: 24, to: 28, kind: 'test', detail: 'Anemia: Hb <11 g/dL in the first and third trimesters, <10.5 g/dL in the second.', note: 'USPSTF gives an I to routine iron screening and supplements. Thresholds read via a 2024 guideline citing ACOG PB 233.', src: ['anemia-preg', 'uspstf-iron-preg'] },
  { id: 'rhig', title: 'RhIG at 28 weeks', from: 28, to: 28, kind: 'med', detail: 'Rh D-negative and unsensitized: 300 mcg (1,500 IU) at about 28 weeks, and again within 72 hours of birth if the baby is Rh D-positive. Also after bleeding, trauma or procedures from 12 weeks.', src: ['acog-rh', 'aabb-rhig'] },
  { id: 'tdap', title: 'Tdap', from: 27, to: 36, kind: 'vax', detail: 'One dose in every pregnancy, preferably early in weeks 27–36, whatever the prior Tdap history. Antibodies cross to protect the newborn from pertussis.', src: ['cdc-adult-notes', 'acog-imm'] },
  { id: 'flu', title: 'Influenza', from: 0, to: 40, kind: 'vax', detail: 'Inactivated or recombinant vaccine in any trimester during flu season. No live (nasal) vaccine in pregnancy.', src: ['cdc-flu', 'acog-imm'] },
  { id: 'covid', title: 'COVID-19', from: 0, to: 40, kind: 'vax', detail: 'ACOG recommends vaccination in any trimester. CDC has given no pregnancy guidance since May 2025.', note: 'This is a federal versus professional split, not a safety finding.', src: ['acog-imm', 'crs-covid'] },
  { id: 'syph3', title: 'Third-trimester infection tests', from: 28, to: 36, kind: 'test', detail: 'Syphilis: ACOG retests everyone in the third trimester and at birth; CDC retests at 28 weeks and birth only if at risk. HIV: repeat before 36 weeks if at risk or in a high-incidence area. Chlamydia and gonorrhea: retest if under 25 or at risk.', note: 'USPSTF makes no statement on repeat syphilis testing.', src: ['acog-syph', 'cdc-syph-preg', 'acog-hiv', 'cdc-std'] },
  { id: 'rsv', title: 'RSV vaccine', from: 32, to: 36, kind: 'vax', detail: 'Abrysvo only, one dose at 32 weeks 0 days–36 weeks 6 days, in season: September–January (CDC) or September–March 1 (ACOG). If the baby is born ≥14 days later, the infant usually needs no RSV antibody. The alternative is infant nirsevimab or clesrovimab.', src: ['cdc-rsv', 'acog-imm', 'mmwr-rsv-infant'] },
  { id: 'gbs', title: 'Group B strep culture', from: 36, to: 37, kind: 'test', detail: 'Vaginal-rectal culture at 36 weeks 0 days–37 weeks 6 days. Positive: intrapartum antibiotics (≥4 hours before birth is best, but do not delay obstetric care to reach it), unless cesarean before labor with intact membranes.', src: ['acog-gbs'] },
  { id: 'birth', title: 'At birth', from: 40, to: 40, kind: 'test', detail: 'Syphilis test at birth (ACOG: everyone). Rapid HIV test if status unknown. Mother HBsAg-positive: baby gets HepB vaccine plus HBIG within 12 hours. RhIG within 72 hours if mother Rh-negative and baby Rh-positive.', src: ['acog-syph', 'acog-hiv', 'cdc-child-notes', 'acog-rh'] },
  { id: 'pp', title: 'Postpartum care', from: 40, to: 52, kind: 'talk', detail: 'Contact within 3 weeks, comprehensive visit by 12 weeks. After GDM: 75 g OGTT at 4–12 weeks. Breastfeeding support, contraception, mood screening.', src: ['acog-pp', 'ada-preg', 'uspstf-bf'] },
];
