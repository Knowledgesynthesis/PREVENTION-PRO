import { Vaccine } from '@/types';

export const vaccines: Vaccine[] = [
  // Pediatric Vaccines
  {
    id: 'hepb_birth',
    name: 'Hepatitis B (HepB)',
    targetGroup: 'All infants',
    ageGroups: ['0-1'],
    timing: 'Birth, 1-2 months, 6-18 months',
    doses: 3,
    interval: 'Birth dose, then 1-2 months later, then 6-18 months',
    notes: 'First dose within 24 hours of birth',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'rotavirus',
    name: 'Rotavirus (RV)',
    targetGroup: 'All infants',
    ageGroups: ['0-1'],
    timing: '2, 4, and 6 months',
    doses: 3,
    interval: 'Minimum 4 weeks between doses',
    contraindications: ['History of intussusception', 'Severe combined immunodeficiency'],
    notes: 'First dose by age 14 weeks 6 days; series completion by age 8 months',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'dtap',
    name: 'Diphtheria, Tetanus, Pertussis (DTaP)',
    targetGroup: 'Children <7 years',
    ageGroups: ['0-1', '1-4', '5-11'],
    timing: '2, 4, 6, 15-18 months, 4-6 years',
    doses: 5,
    interval: 'Minimum 4 weeks between first 3 doses',
    notes: 'Fifth dose not needed if 4th dose given at age ≥4 years',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'hib',
    name: 'Haemophilus influenzae type b (Hib)',
    targetGroup: 'All infants',
    ageGroups: ['0-1', '1-4'],
    timing: '2, 4, 6, 12-15 months',
    doses: 4,
    interval: 'Minimum 4-8 weeks between doses',
    notes: 'Some formulations require only 3 doses',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'pcv',
    name: 'Pneumococcal Conjugate (PCV)',
    targetGroup: 'All infants and high-risk adults',
    ageGroups: ['0-1', '1-4'],
    timing: '2, 4, 6, 12-15 months',
    doses: 4,
    notes: 'PCV15 or PCV20 for children',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'ipv',
    name: 'Inactivated Poliovirus (IPV)',
    targetGroup: 'All children',
    ageGroups: ['0-1', '1-4', '5-11'],
    timing: '2, 4, 6-18 months, 4-6 years',
    doses: 4,
    notes: 'Final dose at age 4-6 years',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'mmr',
    name: 'Measles, Mumps, Rubella (MMR)',
    targetGroup: 'All children',
    ageGroups: ['1-4', '5-11'],
    timing: '12-15 months, 4-6 years',
    doses: 2,
    contraindications: ['Pregnancy', 'Severe immunodeficiency'],
    notes: 'Second dose can be given as early as 4 weeks after first dose',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'varicella',
    name: 'Varicella (VAR)',
    targetGroup: 'All children without evidence of immunity',
    ageGroups: ['1-4', '5-11'],
    timing: '12-15 months, 4-6 years',
    doses: 2,
    contraindications: ['Pregnancy', 'Severe immunodeficiency'],
    notes: 'Also for susceptible adolescents and adults',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'hepa',
    name: 'Hepatitis A (HepA)',
    targetGroup: 'All children',
    ageGroups: ['1-4'],
    timing: '12-23 months, second dose 6-18 months later',
    doses: 2,
    interval: 'Minimum 6 months between doses',
    references: ['ACIP/CDC 2023']
  },
  // Adolescent Vaccines
  {
    id: 'tdap_adolescent',
    name: 'Tetanus, Diphtheria, Pertussis (Tdap)',
    targetGroup: 'Adolescents',
    ageGroups: ['12-17'],
    timing: '11-12 years',
    doses: 1,
    notes: 'Booster Td every 10 years thereafter',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'hpv',
    name: 'Human Papillomavirus (HPV)',
    targetGroup: 'Adolescents and young adults',
    ageGroups: ['12-17', '18-39'],
    timing: '11-12 years (can start at age 9)',
    doses: 2,
    interval: '2-dose series (0, 6-12 months) if started before age 15; 3-dose series if started at age ≥15',
    notes: 'Catch-up vaccination through age 26; shared decision-making for ages 27-45',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'meningococcal_acwy',
    name: 'Meningococcal ACWY (MenACWY)',
    targetGroup: 'Adolescents',
    ageGroups: ['12-17', '18-39'],
    timing: '11-12 years, booster at 16 years',
    doses: 2,
    notes: 'Also for college freshmen living in residence halls and high-risk groups',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'meningococcal_b',
    name: 'Meningococcal B (MenB)',
    targetGroup: 'Adolescents and young adults at increased risk',
    ageGroups: ['12-17', '18-39'],
    timing: '16-18 years (shared decision-making)',
    doses: 2,
    interval: 'Series depends on vaccine brand (0, 1-2 months or 0, 6 months)',
    notes: 'Primarily for outbreak situations and high-risk individuals',
    references: ['ACIP/CDC 2023']
  },
  // Adult Vaccines
  {
    id: 'influenza_annual',
    name: 'Influenza',
    targetGroup: 'All persons ≥6 months',
    ageGroups: ['0-1', '1-4', '5-11', '12-17', '18-39', '40-49', '50-64', '65-74', '75+'],
    timing: 'Annual',
    doses: 1,
    notes: 'Give annually before flu season; children 6 months-8 years may need 2 doses in first year',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'pneumococcal_65',
    name: 'Pneumococcal (PCV20 or PCV15 + PPSV23)',
    targetGroup: 'Adults ≥65 years',
    ageGroups: ['65-74', '75+'],
    timing: 'Age 65',
    doses: 1,
    notes: 'PCV20 alone OR PCV15 followed by PPSV23 (≥1 year later)',
    specialPopulations: [
      {
        group: 'Immunocompromised',
        recommendation: 'Earlier vaccination and additional doses may be needed'
      }
    ],
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'shingles',
    name: 'Zoster (Shingrix)',
    targetGroup: 'Adults ≥50 years',
    ageGroups: ['50-64', '65-74', '75+'],
    timing: 'Age ≥50',
    doses: 2,
    interval: '2-6 months between doses',
    notes: 'Recombinant vaccine preferred over live vaccine',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'covid19',
    name: 'COVID-19',
    targetGroup: 'All persons ≥6 months',
    ageGroups: ['0-1', '1-4', '5-11', '12-17', '18-39', '40-49', '50-64', '65-74', '75+'],
    timing: 'Per current ACIP recommendations',
    doses: 1,
    notes: 'Vaccination schedule updated regularly; consult CDC for current guidance',
    references: ['ACIP/CDC 2024']
  },
  // Pregnancy Vaccines
  {
    id: 'tdap_pregnancy',
    name: 'Tdap in Pregnancy',
    targetGroup: 'Pregnant persons',
    ageGroups: ['18-39', '40-49'],
    timing: '27-36 weeks gestation, each pregnancy',
    doses: 1,
    notes: 'Protects infant from pertussis in first months of life',
    references: ['ACIP/CDC 2023']
  },
  {
    id: 'rsv_pregnancy',
    name: 'RSV in Pregnancy',
    targetGroup: 'Pregnant persons',
    ageGroups: ['18-39', '40-49'],
    timing: '32-36 weeks gestation (seasonal: September-January)',
    doses: 1,
    notes: 'Maternal vaccination to protect infant; seasonal recommendation',
    references: ['ACIP/CDC 2023']
  },
  // Travel and Special Circumstances
  {
    id: 'hepb_adult_risk',
    name: 'Hepatitis B (Adult)',
    targetGroup: 'At-risk adults',
    ageGroups: ['18-39', '40-49', '50-64', '65-74', '75+'],
    timing: 'As needed',
    doses: 3,
    interval: '0, 1, 6 months (or accelerated schedule)',
    specialPopulations: [
      {
        group: 'Healthcare workers',
        recommendation: 'Recommended for all without evidence of immunity'
      },
      {
        group: 'Chronic liver disease',
        recommendation: 'Strongly recommended'
      }
    ],
    references: ['ACIP/CDC 2023']
  },
];
