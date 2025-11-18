import { Screening } from '@/types';

export const screenings: Screening[] = [
  // Breast Cancer Screening
  {
    id: 'breast_cancer_50_74',
    name: 'Breast Cancer Screening',
    category: 'cancer',
    population: 'Women ages 50-74',
    ageGroups: ['50-64', '65-74'],
    interval: 'Every 2 years',
    modality: 'Mammography',
    evidenceGrade: 'B',
    notes: 'USPSTF Grade B recommendation',
    references: ['USPSTF 2016']
  },
  {
    id: 'breast_cancer_40_49',
    name: 'Breast Cancer Screening',
    category: 'cancer',
    population: 'Women ages 40-49',
    ageGroups: ['40-49'],
    interval: 'Individualized decision',
    modality: 'Mammography',
    evidenceGrade: 'C',
    notes: 'Shared decision-making based on individual risk factors, values, and preferences',
    references: ['USPSTF 2016']
  },
  // Cervical Cancer Screening
  {
    id: 'cervical_cancer_21_29',
    name: 'Cervical Cancer Screening',
    category: 'cancer',
    population: 'Women ages 21-29',
    ageGroups: ['18-39'],
    interval: 'Every 3 years',
    modality: 'Pap smear (cytology alone)',
    evidenceGrade: 'A',
    notes: 'Do not screen with HPV testing',
    references: ['USPSTF 2018']
  },
  {
    id: 'cervical_cancer_30_65',
    name: 'Cervical Cancer Screening',
    category: 'cancer',
    population: 'Women ages 30-65',
    ageGroups: ['18-39', '40-49', '50-64', '65-74'],
    interval: 'Every 3 years (Pap alone) or Every 5 years (HPV alone or Pap + HPV co-testing)',
    modality: 'Pap smear, HPV testing, or co-testing',
    evidenceGrade: 'A',
    notes: 'Multiple acceptable strategies',
    references: ['USPSTF 2018']
  },
  // Colorectal Cancer Screening
  {
    id: 'colorectal_cancer_50_75',
    name: 'Colorectal Cancer Screening',
    category: 'cancer',
    population: 'Adults ages 50-75',
    ageGroups: ['50-64', '65-74', '75+'],
    interval: 'Every 10 years (colonoscopy), Every year (FIT), Every 1-3 years (FIT-DNA)',
    modality: 'Colonoscopy, FIT, FIT-DNA, CT colonography, flexible sigmoidoscopy',
    evidenceGrade: 'A',
    notes: 'Multiple screening strategies available; choice depends on patient preference and availability',
    references: ['USPSTF 2021']
  },
  {
    id: 'colorectal_cancer_45_49',
    name: 'Colorectal Cancer Screening',
    category: 'cancer',
    population: 'Adults ages 45-49',
    ageGroups: ['40-49'],
    interval: 'Same as 50-75',
    modality: 'Same modalities as ages 50-75',
    evidenceGrade: 'B',
    notes: 'Extended recommendation to younger adults',
    references: ['USPSTF 2021']
  },
  // Lung Cancer Screening
  {
    id: 'lung_cancer_ldct',
    name: 'Lung Cancer Screening',
    category: 'cancer',
    population: 'Adults ages 50-80 with 20 pack-year smoking history',
    ageGroups: ['50-64', '65-74', '75+'],
    interval: 'Annual',
    modality: 'Low-dose CT (LDCT)',
    evidenceGrade: 'B',
    notes: 'For current smokers or those who quit within the past 15 years',
    riskFactors: ['20+ pack-year smoking history', 'Currently smoke or quit within 15 years'],
    references: ['USPSTF 2021']
  },
  // Hypertension Screening
  {
    id: 'hypertension_18_plus',
    name: 'Hypertension Screening',
    category: 'cardiovascular',
    population: 'Adults 18 and older',
    ageGroups: ['18-39', '40-49', '50-64', '65-74', '75+'],
    interval: 'Every year for adults ≥40 or at increased risk; Every 3-5 years for ages 18-39 with normal BP and no risk factors',
    modality: 'Blood pressure measurement',
    evidenceGrade: 'A',
    notes: 'Obtain measurements outside clinical setting for diagnostic confirmation',
    references: ['USPSTF 2021']
  },
  // Lipid Disorders
  {
    id: 'lipid_screening_40_75',
    name: 'Lipid Disorders Screening',
    category: 'cardiovascular',
    population: 'Adults ages 40-75 without CVD',
    ageGroups: ['40-49', '50-64', '65-74'],
    interval: 'Every 5 years',
    modality: 'Lipid panel',
    evidenceGrade: 'B',
    notes: 'For cardiovascular risk assessment',
    references: ['USPSTF 2016']
  },
  // Diabetes Screening
  {
    id: 'diabetes_screening_35_70',
    name: 'Type 2 Diabetes Screening',
    category: 'metabolic',
    population: 'Adults ages 35-70 who are overweight or obese',
    ageGroups: ['18-39', '40-49', '50-64', '65-74'],
    interval: 'Every 3 years',
    modality: 'Fasting plasma glucose, HbA1c, or oral glucose tolerance test',
    evidenceGrade: 'B',
    riskFactors: ['BMI ≥25 (≥23 in Asian Americans)', 'Overweight/obesity'],
    references: ['USPSTF 2021']
  },
  // Depression Screening
  {
    id: 'depression_screening',
    name: 'Depression Screening',
    category: 'behavioral',
    population: 'General adult population',
    ageGroups: ['18-39', '40-49', '50-64', '65-74', '75+'],
    interval: 'Periodically',
    modality: 'Validated screening tools (PHQ-9, PHQ-2)',
    evidenceGrade: 'B',
    notes: 'When systems are in place for diagnosis, treatment, and follow-up',
    references: ['USPSTF 2016']
  },
  // Osteoporosis Screening
  {
    id: 'osteoporosis_women_65',
    name: 'Osteoporosis Screening',
    category: 'other',
    population: 'Women 65 and older',
    ageGroups: ['65-74', '75+'],
    interval: 'At least once; rescreening interval unclear',
    modality: 'DEXA scan',
    evidenceGrade: 'B',
    notes: 'Also for postmenopausal women <65 at increased risk',
    references: ['USPSTF 2018']
  },
  // HIV Screening
  {
    id: 'hiv_screening_15_65',
    name: 'HIV Screening',
    category: 'infectious',
    population: 'Adolescents and adults ages 15-65',
    ageGroups: ['12-17', '18-39', '40-49', '50-64', '65-74'],
    interval: 'At least once; more frequently for high-risk individuals',
    modality: 'HIV antibody/antigen test',
    evidenceGrade: 'A',
    notes: 'All pregnant persons should be screened',
    references: ['USPSTF 2019']
  },
  // Hepatitis C Screening
  {
    id: 'hepatitis_c_screening',
    name: 'Hepatitis C Screening',
    category: 'infectious',
    population: 'Adults ages 18-79',
    ageGroups: ['18-39', '40-49', '50-64', '65-74', '75+'],
    interval: 'One-time screening',
    modality: 'HCV antibody test',
    evidenceGrade: 'B',
    notes: 'One-time screening for all adults; periodic screening for those with risk factors',
    riskFactors: ['Injection drug use', 'Blood transfusion before 1992'],
    references: ['USPSTF 2020']
  },
  // STI Screening
  {
    id: 'chlamydia_gonorrhea_women',
    name: 'Chlamydia and Gonorrhea Screening',
    category: 'infectious',
    population: 'Sexually active women ≤24 and older women at increased risk',
    ageGroups: ['12-17', '18-39', '40-49'],
    interval: 'Annual',
    modality: 'NAAT testing',
    evidenceGrade: 'B',
    riskFactors: ['Multiple partners', 'New partner', 'Partner with STI', 'Inconsistent condom use'],
    references: ['USPSTF 2021']
  },
  // Syphilis Screening
  {
    id: 'syphilis_high_risk',
    name: 'Syphilis Screening',
    category: 'infectious',
    population: 'Persons at increased risk and all pregnant persons',
    ageGroups: ['18-39', '40-49', '50-64'],
    interval: 'Periodically for high-risk; all pregnant persons',
    modality: 'Nontreponemal and treponemal tests',
    evidenceGrade: 'A',
    riskFactors: ['Men who have sex with men', 'HIV infection', 'History of incarceration'],
    references: ['USPSTF 2022']
  },
];
