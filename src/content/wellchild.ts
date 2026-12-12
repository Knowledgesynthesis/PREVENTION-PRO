// Well-child visits (Bright Futures/AAP 2024 periodicity schedule) with the CDC vaccine schedule in effect (July 2025).

export interface Visit {
  id: string;
  label: string;
  /** age in months, for ordering and the timeline */
  m: number;
  screen: string[];
  vaccines: string[];
  guidance: string[];
  src: string[];
}

export const VISITS: Visit[] = [
  {
    id: 'newborn', label: 'Newborn', m: 0,
    screen: [
      'State newborn blood screen. Hearing: screen by 1 month, diagnose by 3 months, intervene by 6 months (JCIH 1-3-6)',
      'CCHD pulse oximetry: pass needs SpO2 ≥95% in both right hand and a foot, with ≤3% difference; only 1 repeat if borderline',
      'Bilirubin before discharge (AAP 2022), with follow-up by risk',
    ],
    vaccines: ['Hepatitis B within 24 h (≥2,000 g and stable); with HBIG within 12 h if mother HBsAg-positive', 'RSV antibody in the first week if born October–March and mother not vaccinated ≥14 days before birth'],
    guidance: [
      'Eye prophylaxis for gonococcal ophthalmia (USPSTF A)',
      'Vitamin D 400 IU daily if receiving any breast milk',
      'Safe sleep: on the back, firm flat surface, own sleep space in the parents’ room for at least 6 months, nothing soft in the bed',
      'Rear-facing car seat for as long as the seat allows',
    ],
    src: ['aap-cchd', 'jcih', 'aap-bili', 'cdc-child-notes', 'uspstf-ocular', 'cdc-vitd-infant', 'aap-sleep', 'aap-carseat'],
  },
  {
    id: 'd3', label: '3–5 days', m: 0.1,
    screen: ['Weight and feeding check', 'Bilirubin follow-up according to the discharge plan', 'Confirm newborn screens were done and results seen'],
    vaccines: ['Hepatitis B if not given at birth'],
    guidance: ['Feeding support', 'Safe sleep reinforced'],
    src: ['aap-periodicity', 'aap-bili'],
  },
  {
    id: 'm1', label: '1 month', m: 1,
    screen: ['Maternal depression screen (at 1, 2, 4 and 6 months)'],
    vaccines: ['Hepatitis B dose 2 (1–2 months)'],
    guidance: ['Vitamin D 400 IU if breastfed', 'Fever under 3 months needs same-day care'],
    src: ['aap-periodicity', 'cdc-child-notes'],
  },
  {
    id: 'm2', label: '2 months', m: 2,
    screen: ['Maternal depression screen'],
    vaccines: ['DTaP, Hib, IPV, PCV, rotavirus (dose 1)', 'Hepatitis B if dose 2 not yet given'],
    guidance: ['Rotavirus cannot start at 15 weeks 0 days or later, so do not delay dose 1'],
    src: ['aap-periodicity', 'cdc-child-notes'],
  },
  {
    id: 'm4', label: '4 months', m: 4,
    screen: ['Maternal depression screen', 'Anemia risk assessment'],
    vaccines: ['DTaP, Hib, IPV, PCV, rotavirus (dose 2)'],
    guidance: [
      'Iron 1 mg/kg/day for exclusively breastfed term infants until iron-rich foods are established',
      'Severe eczema or egg allergy: plan peanut introduction at 4–6 months (consider allergy testing first)',
    ],
    src: ['aap-periodicity', 'cdc-child-notes', 'aap-iron', 'niaid-peanut'],
  },
  {
    id: 'm6', label: '6 months', m: 6,
    screen: ['Maternal depression screen', 'Oral health: fluoride varnish once teeth erupt'],
    vaccines: ['DTaP, PCV (dose 3); Hib dose 3 depending on brand; rotavirus dose 3 if RotaTeq', 'IPV dose 3 (6–18 months), HepB dose 3 (6–18 months)', 'Influenza (2 doses the first season); COVID-19 per current schedule'],
    guidance: ['Oral fluoride from 6 months if water is low in fluoride', 'Mild-moderate eczema: introduce peanut around 6 months at home', 'Start solids; avoid honey before 1 year'],
    src: ['cdc-child-notes', 'uspstf-caries', 'niaid-peanut'],
  },
  {
    id: 'm9', label: '9 months', m: 9,
    screen: ['Developmental screening with a standardized tool', 'Lead risk assessment'],
    vaccines: ['Catch up any missed doses'],
    guidance: ['Childproofing, water safety', 'Infants 6–11 months traveling abroad: 1 early MMR dose'],
    src: ['aap-dev', 'cdc-lead', 'cdc-child-notes'],
  },
  {
    id: 'm12', label: '12 months', m: 12,
    screen: ['Hemoglobin', 'Blood lead test (required at 12 and 24 months for Medicaid; high-risk children otherwise). CDC reference value 3.5 µg/dL', 'Fluoride varnish every 3–6 months by caries risk'],
    vaccines: ['MMR and varicella (separate shots preferred for dose 1)', 'Hepatitis A dose 1', 'PCV dose 4 and Hib booster (12–15 months)'],
    guidance: ['Move from bottle to cup', 'Firearm storage: unloaded, locked, ammunition stored separately'],
    src: ['aap-periodicity', 'cdc-lead', 'mmwr-lead', 'cdc-child-notes', 'aap-firearm'],
  },
  {
    id: 'm15', label: '15 months', m: 15,
    screen: ['Developmental surveillance'],
    vaccines: ['DTaP dose 4 (15–18 months)', 'Any 12–15 month doses still due'],
    guidance: ['Toddler drowning risk: barriers, constant supervision near water'],
    src: ['cdc-child-notes', 'aap-drowning'],
  },
  {
    id: 'm18', label: '18 months', m: 18,
    screen: ['Developmental screening', 'Autism screening (M-CHAT-R/F)'],
    vaccines: ['Hepatitis A dose 2 (≥6 months after dose 1)'],
    guidance: ['Limit screens; read together'],
    src: ['aap-dev', 'aap-asd', 'cdc-child-notes'],
  },
  {
    id: 'm24', label: '2 years', m: 24,
    screen: ['Autism screening', 'Blood lead (Medicaid; 24–72 months if never tested)', 'BMI percentile from age 2'],
    vaccines: ['Catch-up only'],
    guidance: ['Healthy eating, active play'],
    src: ['aap-asd', 'cdc-lead', 'fr-bf'],
  },
  {
    id: 'm30', label: '30 months', m: 30,
    screen: ['Developmental screening'],
    vaccines: ['Influenza every fall'],
    guidance: ['Toilet training, language'],
    src: ['aap-dev'],
  },
  {
    id: 'y3', label: '3 years', m: 36,
    screen: ['Blood pressure at yearly visits from 3', 'Vision screening at least once between 3 and 5 (USPSTF B)'],
    vaccines: ['Influenza every fall'],
    guidance: ['Forward-facing harness seat once rear-facing limits are outgrown'],
    src: ['aap-bp', 'uspstf-vision', 'aap-carseat'],
  },
  {
    id: 'y4', label: '4–6 years', m: 48,
    screen: ['Vision and hearing', 'BMI percentile'],
    vaccines: ['DTaP dose 5, IPV dose 4, MMR dose 2, varicella dose 2'],
    guidance: ['Booster seat until the adult belt fits; back seat until 13', 'Swimming lessons, life jackets'],
    src: ['cdc-child-notes', 'aap-carseat', 'aap-drowning'],
  },
  {
    id: 'y6', label: '6–8 years', m: 72,
    screen: ['BMI ≥95th percentile: intensive behavioral program, at least 26 contact hours (USPSTF B)', 'Anxiety screening from 8 (USPSTF B)'],
    vaccines: ['Influenza every fall'],
    guidance: ['Sun protection if fair skin', 'Physical activity at least 60 minutes a day'],
    src: ['uspstf-obesity-kids', 'uspstf-anx-youth', 'uspstf-skin', 'pag'],
  },
  {
    id: 'y9', label: '9–10 years', m: 108,
    screen: ['Lipid screening once between 9 and 11 years'],
    vaccines: ['HPV can start at 9 (AAP: start 9–12)'],
    guidance: ['Puberty, online safety'],
    src: ['aap-periodicity', 'acc-lipid', 'cdc-child-notes', 'aap-2025'],
  },
  {
    id: 'y11', label: '11–12 years', m: 132,
    screen: ['Depression and suicide risk screening from 12', 'Hearing once between 11 and 14', 'Tobacco, alcohol and drug risk assessment'],
    vaccines: ['Tdap, HPV (2 doses if started before 15), MenACWY dose 1'],
    guidance: ['Firearm storage, especially with any suicide risk', 'Tobacco and vaping prevention (USPSTF B)'],
    src: ['aap-periodicity', 'uspstf-dep-youth', 'cdc-child-notes', 'aap-firearm', 'uspstf-tobacco-youth'],
  },
  {
    id: 'y13', label: '13–15 years', m: 156,
    screen: ['Adult BP categories apply from 13 (≥130/80 is stage 1)', 'Obesity: offer medicine from 12; surgery evaluation from 13 for severe obesity', 'Chlamydia and gonorrhea if sexually active (females)'],
    vaccines: ['Catch-up: HPV, MenACWY, Tdap, hepatitis A and B, MMR, varicella'],
    guidance: ['Confidential time without the parent'],
    src: ['aap-bp', 'aap-obesity', 'uspstf-ctng', 'cdc-child-notes'],
  },
  {
    id: 'y16', label: '16–18 years', m: 192,
    screen: ['HIV at least once between 15 and 21', 'Lipid screening once between 17 and 21', 'Hepatitis C at least once from 18', 'Hearing once between 15 and 17'],
    vaccines: ['MenACWY booster at 16', 'MenB by shared decision (16–23, best at 16–18)'],
    guidance: ['Driving safety, seat belts', 'Contraception and PrEP when indicated'],
    src: ['aap-periodicity', 'cdc-child-notes', 'uspstf-prep'],
  },
  {
    id: 'y18', label: '18–21 years', m: 216,
    screen: ['Cervical cytology from 21', 'Alcohol and drug screening (adult rules from 18)', 'Hearing once between 18 and 21'],
    vaccines: ['Adult schedule: yearly flu, COVID-19, HPV catch-up through 26, hepatitis B'],
    guidance: ['Transition to adult care'],
    src: ['uspstf-cervical', 'uspstf-alcohol', 'aap-periodicity', 'cdc-adult-notes'],
  },
];
