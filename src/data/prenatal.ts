import { PrenatalGuidance } from '@/types';

export const prenatalGuidance: PrenatalGuidance[] = [
  {
    id: 'folic_acid',
    topic: 'Folic Acid Supplementation',
    timing: 'Begin ≥1 month before conception through 12 weeks gestation',
    recommendation: 'All persons planning or capable of pregnancy should take 0.4-0.8 mg (400-800 mcg) folic acid daily',
    rationale: 'Reduces risk of neural tube defects by 50-70%',
    evidenceGrade: 'A',
    notes: [
      'Higher dose (4 mg daily) for those with prior affected pregnancy',
      'Higher dose also considered for certain medications (e.g., antiepileptics)',
      'Folic acid fortification of grain products provides ~100 mcg/day'
    ],
    references: ['USPSTF 2017', 'ACOG 2017']
  },
  {
    id: 'prenatal_labs_first_visit',
    topic: 'Initial Prenatal Laboratory Testing',
    timing: 'First prenatal visit',
    recommendation: 'Comprehensive initial screening panel',
    rationale: 'Identifies conditions requiring treatment or monitoring during pregnancy',
    notes: [
      'Blood type and Rh(D) status',
      'Antibody screen (indirect Coombs)',
      'Complete blood count (anemia screening)',
      'Urinalysis and urine culture (asymptomatic bacteriuria)',
      'Rubella immunity',
      'Hepatitis B surface antigen',
      'Syphilis screening (RPR or VDRL)',
      'HIV screening',
      'Gonorrhea and Chlamydia (NAAT)',
      'Pap smear if due',
      'Hepatitis C antibody (universal screening recommended)'
    ],
    references: ['ACOG 2023', 'USPSTF']
  },
  {
    id: 'rh_status',
    topic: 'Rh(D) Blood Typing and Antibody Testing',
    timing: 'First prenatal visit and 28 weeks',
    recommendation: 'Test all pregnant persons for ABO blood group and Rh(D) type at first visit; repeat antibody screen at 28 weeks',
    rationale: 'Identifies Rh(D)-negative individuals who need Rh immunoglobulin to prevent hemolytic disease of the newborn',
    evidenceGrade: 'A',
    notes: [
      'Rh(D)-negative persons receive RhoGAM at 28 weeks gestation',
      'Additional dose given within 72 hours after delivery if infant is Rh(D)-positive',
      'Also give after miscarriage, ectopic pregnancy, amniocentesis, or antepartum bleeding',
      'Typical dose: 300 mcg Rh immunoglobulin'
    ],
    references: ['USPSTF 2020', 'ACOG 2017']
  },
  {
    id: 'hiv_screening_pregnancy',
    topic: 'HIV Screening in Pregnancy',
    timing: 'First prenatal visit; third trimester repeat if high risk',
    recommendation: 'Screen all pregnant persons for HIV at first prenatal visit',
    rationale: 'Antiretroviral therapy during pregnancy reduces mother-to-child transmission to <1%',
    evidenceGrade: 'A',
    notes: [
      'Repeat in third trimester (preferably <36 weeks) in high-prevalence areas or high-risk individuals',
      'Opt-out screening approach recommended',
      'Rapid testing in labor if no prior screening'
    ],
    references: ['USPSTF 2019', 'ACOG/ACNM 2018']
  },
  {
    id: 'hepatitis_b_pregnancy',
    topic: 'Hepatitis B Screening in Pregnancy',
    timing: 'First prenatal visit; repeat in third trimester if high risk',
    recommendation: 'Screen all pregnant persons for hepatitis B surface antigen (HBsAg)',
    rationale: 'Identifies chronic HBV infection; allows for neonatal immunoprophylaxis to prevent vertical transmission',
    evidenceGrade: 'A',
    notes: [
      'Infants of HBsAg-positive mothers receive HBIG and HepB vaccine within 12 hours of birth',
      'Repeat screening in third trimester if high-risk behaviors or exposure',
      'Consider antiviral therapy in third trimester if high viral load'
    ],
    references: ['USPSTF 2019', 'ACOG 2021']
  },
  {
    id: 'hepatitis_c_pregnancy',
    topic: 'Hepatitis C Screening in Pregnancy',
    timing: 'First prenatal visit (universal screening)',
    recommendation: 'Screen all pregnant persons for hepatitis C antibody',
    rationale: 'Identifies HCV infection; allows counseling and infant testing/monitoring',
    notes: [
      'If HCV antibody positive, confirm with HCV RNA (viral load)',
      'Vertical transmission risk ~5-6%',
      'No intervention to prevent transmission, but identifies need for infant follow-up',
      'Treatment deferred until after pregnancy/breastfeeding'
    ],
    references: ['USPSTF 2020', 'ACOG/SMFM 2023']
  },
  {
    id: 'syphilis_screening_pregnancy',
    topic: 'Syphilis Screening in Pregnancy',
    timing: 'First prenatal visit; repeat at 28 weeks and delivery in high-prevalence areas',
    recommendation: 'Screen all pregnant persons for syphilis at first visit',
    rationale: 'Early treatment prevents congenital syphilis',
    evidenceGrade: 'A',
    notes: [
      'Use nontreponemal test (RPR or VDRL) with confirmatory treponemal test',
      'Repeat screening at 28 weeks and delivery in high-prevalence communities',
      'Treatment: Benzathine penicillin G (dose based on stage)',
      'Congenital syphilis is preventable with prenatal screening and treatment'
    ],
    references: ['USPSTF 2022', 'CDC STI Treatment Guidelines 2021']
  },
  {
    id: 'gonorrhea_chlamydia_pregnancy',
    topic: 'Gonorrhea and Chlamydia Screening in Pregnancy',
    timing: 'First prenatal visit; third trimester for those <25 or at increased risk',
    recommendation: 'Screen all pregnant persons ≤24 years and those at increased risk for gonorrhea and chlamydia at first visit',
    rationale: 'Prevents complications including preterm birth, premature rupture of membranes, and neonatal infection',
    evidenceGrade: 'B',
    notes: [
      'NAAT testing on urine or cervical/vaginal swab',
      'Rescreen in third trimester if at ongoing risk',
      'Treat with pregnancy-safe antibiotics (e.g., azithromycin, ceftriaxone)',
      'Test of cure 3-4 weeks after treatment completion'
    ],
    references: ['USPSTF 2021', 'CDC STI Treatment Guidelines 2021']
  },
  {
    id: 'asymptomatic_bacteriuria',
    topic: 'Asymptomatic Bacteriuria Screening',
    timing: '12-16 weeks gestation (or first prenatal visit)',
    recommendation: 'Screen all pregnant persons for asymptomatic bacteriuria with urine culture',
    rationale: 'Treatment reduces risk of pyelonephritis and low birth weight',
    evidenceGrade: 'B',
    notes: [
      'Obtain urine culture (not just urinalysis)',
      'Positive if ≥100,000 CFU/mL of single organism',
      'Treat with antibiotics based on sensitivities',
      'Test of cure after treatment'
    ],
    references: ['USPSTF 2019', 'ACOG 2018']
  },
  {
    id: 'gestational_diabetes',
    topic: 'Gestational Diabetes Screening',
    timing: '24-28 weeks gestation',
    recommendation: 'Screen all pregnant persons for gestational diabetes at 24-28 weeks',
    rationale: 'Identifies GDM; treatment reduces maternal and neonatal complications',
    evidenceGrade: 'B',
    notes: [
      'One-step approach: 75g OGTT (fasting, 1h, 2h glucose)',
      'Two-step approach: 50g glucose challenge test, then 100g OGTT if abnormal',
      'Early screening (first visit) for those with risk factors',
      'Treatment: diet, glucose monitoring, insulin if needed'
    ],
    references: ['USPSTF 2021', 'ACOG 2018']
  },
  {
    id: 'anemia_screening',
    topic: 'Anemia Screening in Pregnancy',
    timing: 'First prenatal visit and again at 24-28 weeks',
    recommendation: 'Screen all pregnant persons for anemia with complete blood count',
    rationale: 'Identifies iron deficiency; supplementation improves maternal and fetal outcomes',
    notes: [
      'Hemoglobin <11 g/dL in first or third trimester is anemia',
      'Hemoglobin <10.5 g/dL in second trimester is anemia',
      'Routine iron supplementation (30 mg elemental iron daily) often recommended',
      'Higher doses for confirmed iron deficiency anemia'
    ],
    references: ['CDC', 'ACOG 2021']
  },
  {
    id: 'group_b_strep',
    topic: 'Group B Streptococcus (GBS) Screening',
    timing: '36-37 weeks gestation',
    recommendation: 'Screen all pregnant persons for GBS colonization at 36-37 weeks with vaginal-rectal culture',
    rationale: 'Intrapartum antibiotic prophylaxis for GBS-positive patients reduces neonatal early-onset GBS disease',
    notes: [
      'Collect vaginal-rectal swab for culture',
      'If positive, give intrapartum penicillin or ampicillin',
      'No screening needed if prior infant with GBS disease or GBS bacteriuria in current pregnancy (automatically treat)',
      'No treatment needed for planned cesarean delivery before labor and membrane rupture'
    ],
    references: ['CDC 2020', 'ACOG 2020']
  },
  {
    id: 'vaccines_pregnancy',
    topic: 'Vaccinations in Pregnancy',
    timing: 'Throughout pregnancy',
    recommendation: 'Administer indicated vaccines during pregnancy',
    rationale: 'Protects pregnant person and provides passive immunity to infant',
    notes: [
      'Influenza vaccine: Give during any trimester of pregnancy during flu season',
      'Tdap vaccine: Give at 27-36 weeks gestation during each pregnancy',
      'RSV vaccine (Abrysvo): Give at 32-36 weeks gestation, September-January (seasonal)',
      'COVID-19 vaccine: Recommended during pregnancy',
      'Avoid live vaccines (MMR, varicella) during pregnancy'
    ],
    references: ['ACIP/CDC 2023', 'ACOG 2023']
  },
  {
    id: 'preeclampsia_prevention',
    topic: 'Preeclampsia Prevention with Low-Dose Aspirin',
    timing: 'Begin at 12 weeks gestation through delivery',
    recommendation: 'Low-dose aspirin (81 mg daily) for those at high risk of preeclampsia',
    rationale: 'Reduces risk of preeclampsia, preterm birth, and intrauterine growth restriction',
    evidenceGrade: 'B',
    notes: [
      'High-risk factors: prior preeclampsia, multifetal gestation, chronic hypertension, diabetes, renal disease, autoimmune disease',
      'Moderate risk factors: first pregnancy, obesity (BMI ≥30), family history, age ≥35, low SES, Black race',
      'Start ideally before 16 weeks gestation',
      'Continue through delivery'
    ],
    references: ['USPSTF 2021', 'ACOG 2018']
  },
  {
    id: 'genetic_screening',
    topic: 'Prenatal Genetic Screening and Diagnostic Testing',
    timing: 'First and/or second trimester',
    recommendation: 'Offer all pregnant persons screening or diagnostic testing for aneuploidy and genetic conditions',
    rationale: 'Allows informed decision-making and pregnancy management',
    notes: [
      'Screening options: cell-free DNA (cfDNA/NIPT), first-trimester combined test, quad screen',
      'Diagnostic testing: chorionic villus sampling (10-13 weeks) or amniocentesis (15-20 weeks)',
      'Carrier screening for cystic fibrosis, spinal muscular atrophy, hemoglobinopathies',
      'Additional carrier screening based on ethnicity and family history',
      'Genetic counseling for abnormal results or high-risk patients'
    ],
    references: ['ACOG 2020', 'ACMG 2021']
  },
  {
    id: 'ultrasound_dating',
    topic: 'Ultrasound for Pregnancy Dating and Anatomy',
    timing: 'First trimester (dating) and 18-22 weeks (anatomy)',
    recommendation: 'Ultrasound for accurate pregnancy dating and fetal anatomic survey',
    rationale: 'Establishes gestational age and identifies structural anomalies',
    notes: [
      'First-trimester ultrasound (crown-rump length) most accurate for dating',
      'Anatomy scan at 18-22 weeks evaluates fetal structures',
      'Early ultrasound recommended to confirm viability and number of fetuses',
      'Additional ultrasounds based on clinical indications'
    ],
    references: ['ACOG 2017']
  },
  {
    id: 'substance_use_screening',
    topic: 'Substance Use Screening in Pregnancy',
    timing: 'First prenatal visit and periodically',
    recommendation: 'Screen all pregnant persons for tobacco, alcohol, and drug use',
    rationale: 'Identifies substance use; allows for intervention and referral',
    notes: [
      'Use validated screening tools (e.g., 4Ps, CRAFFT, AUDIT)',
      'Provide brief intervention and referral to treatment',
      'Tobacco cessation counseling and pharmacotherapy (NRT with caution)',
      'No safe level of alcohol in pregnancy',
      'Opioid use disorder: medication-assisted treatment with methadone or buprenorphine'
    ],
    references: ['ACOG 2017', 'USPSTF']
  },
  {
    id: 'depression_screening_pregnancy',
    topic: 'Perinatal Depression Screening',
    timing: 'At least once during pregnancy and postpartum period',
    recommendation: 'Screen for depression during pregnancy and postpartum',
    rationale: 'Identifies perinatal depression; treatment improves outcomes for both parent and infant',
    evidenceGrade: 'B',
    notes: [
      'Use validated tools: Edinburgh Postnatal Depression Scale (EPDS), PHQ-9',
      'Screen at least once during perinatal period; more frequently if high risk',
      'Systems must be in place for diagnosis, treatment, and follow-up',
      'Counseling and/or antidepressants (SSRIs generally safe)'
    ],
    references: ['USPSTF 2019', 'ACOG 2018']
  },
  {
    id: 'intimate_partner_violence',
    topic: 'Intimate Partner Violence Screening',
    timing: 'Throughout pregnancy at each trimester',
    recommendation: 'Screen all women for intimate partner violence',
    rationale: 'Pregnancy is a period of increased risk; screening identifies those needing support',
    notes: [
      'Screen in private, confidential setting',
      'Use validated tools (e.g., HITS, HARK)',
      'Provide resources and safety planning',
      'National Domestic Violence Hotline: 1-800-799-SAFE (7233)',
      'Document thoroughly for legal purposes if needed'
    ],
    references: ['USPSTF 2018', 'ACOG 2012']
  },
];
