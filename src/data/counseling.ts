import { CounselingTopic } from '@/types';

export const counselingTopics: CounselingTopic[] = [
  {
    id: 'smoking_cessation',
    name: 'Smoking Cessation',
    category: 'smoking',
    population: 'All adults who use tobacco',
    evidenceGrade: 'A',
    keyPoints: [
      'Ask all adults about tobacco use at every visit',
      'Advise all tobacco users to quit',
      'Assess willingness to quit',
      'Assist with quit plan and pharmacotherapy',
      'Arrange follow-up',
    ],
    approach: 'Use the 5 A\'s framework: Ask, Advise, Assess, Assist, Arrange. Combine behavioral interventions with FDA-approved pharmacotherapy (nicotine replacement, varenicline, or bupropion) for best results.',
    resources: [
      '1-800-QUIT-NOW (national quitline)',
      'smokefree.gov',
      'CDC Tips From Former Smokers campaign'
    ],
    references: ['USPSTF 2021']
  },
  {
    id: 'weight_loss_counseling',
    name: 'Weight Loss and Healthy Lifestyle Counseling',
    category: 'diet',
    population: 'Adults with BMI ≥30',
    evidenceGrade: 'B',
    keyPoints: [
      'Screen all adults for obesity (BMI ≥30)',
      'Offer or refer to intensive, multicomponent behavioral interventions',
      'Interventions should include ≥12 sessions over 1 year',
      'Focus on diet, physical activity, and behavioral strategies',
      'Consider pharmacotherapy for select patients',
    ],
    approach: 'Intensive behavioral interventions are most effective. Programs should be comprehensive, include individual or group sessions, and address diet, exercise, and behavioral change strategies.',
    resources: [
      'CDC Healthy Weight resources',
      'MyPlate.gov for dietary guidance',
      'Community-based weight loss programs'
    ],
    references: ['USPSTF 2018']
  },
  {
    id: 'alcohol_screening',
    name: 'Alcohol Misuse Screening and Counseling',
    category: 'alcohol',
    population: 'Adults 18 years and older',
    evidenceGrade: 'B',
    keyPoints: [
      'Screen all adults for unhealthy alcohol use',
      'Use validated screening tools (AUDIT, AUDIT-C, CAGE)',
      'Provide brief behavioral counseling for risky drinking',
      'Counseling reduces alcohol consumption and related harms',
      'Refer for specialty treatment if alcohol use disorder identified',
    ],
    approach: 'Use screening questionnaires to identify risky drinking. Provide brief counseling interventions (5-15 minutes) focusing on setting goals, providing feedback, and developing action plans.',
    resources: [
      'NIAAA healthcare professional resources',
      'SAMHSA National Helpline: 1-800-662-HELP',
      'Rethinking Drinking (rethinkingdrinking.niaaa.nih.gov)'
    ],
    references: ['USPSTF 2018']
  },
  {
    id: 'healthy_diet',
    name: 'Healthy Diet and Physical Activity Counseling',
    category: 'diet',
    population: 'Adults with cardiovascular risk factors',
    evidenceGrade: 'B',
    keyPoints: [
      'Offer behavioral counseling to promote healthy diet and physical activity',
      'Target adults with CVD risk factors (hypertension, dyslipidemia, diabetes, metabolic syndrome)',
      'Mediterranean-style diet shows cardiovascular benefit',
      'Recommend ≥150 minutes moderate-intensity aerobic activity per week',
      'Combine dietary and activity counseling for best results',
    ],
    approach: 'Provide individualized counseling on dietary patterns (emphasizing fruits, vegetables, whole grains, low-fat dairy, lean proteins) and physical activity goals.',
    resources: [
      'American Heart Association dietary guidelines',
      'Physical Activity Guidelines for Americans',
      'MyPlate.gov'
    ],
    references: ['USPSTF 2020']
  },
  {
    id: 'diabetes_prevention',
    name: 'Diabetes Prevention Counseling',
    category: 'diet',
    population: 'Adults ages 35-70 with overweight/obesity and prediabetes',
    evidenceGrade: 'B',
    keyPoints: [
      'Screen for prediabetes in overweight/obese adults ages 35-70',
      'Refer patients with prediabetes to intensive behavioral counseling',
      'Target 5-7% weight loss and ≥150 minutes physical activity per week',
      'National Diabetes Prevention Program (DPP) is evidence-based',
      'Reduces progression to type 2 diabetes by 58%',
    ],
    approach: 'Refer to structured lifestyle change programs modeled on the Diabetes Prevention Program, which include dietary changes, increased physical activity, and behavioral strategies.',
    resources: [
      'National Diabetes Prevention Program locator (cdc.gov/diabetes/prevention)',
      'CDC Prediabetes resources',
      'American Diabetes Association'
    ],
    references: ['USPSTF 2021']
  },
  {
    id: 'falls_prevention',
    name: 'Falls Prevention Counseling',
    category: 'safety',
    population: 'Community-dwelling adults ≥65 at increased risk',
    evidenceGrade: 'B',
    keyPoints: [
      'Screen older adults for fall risk annually',
      'Exercise interventions reduce falls (especially balance and strength training)',
      'Multifactorial risk assessment and individualized interventions',
      'Address medications, vision, home hazards, footwear',
      'Vitamin D supplementation for those with deficiency or at high risk',
    ],
    approach: 'Assess fall history and risk factors. Recommend exercise programs that include balance, gait, and strength training. Conduct home safety assessments. Review medications.',
    resources: [
      'CDC STEADI (Stopping Elderly Accidents, Deaths & Injuries)',
      'National Council on Aging Falls Prevention programs',
      'Otago Exercise Programme'
    ],
    references: ['USPSTF 2018']
  },
  {
    id: 'dental_caries_children',
    name: 'Dental Caries Prevention in Children',
    category: 'other',
    population: 'Children <5 years',
    evidenceGrade: 'B',
    keyPoints: [
      'Primary care clinicians should apply fluoride varnish to teeth of children <5',
      'Prescribe oral fluoride supplementation starting at age 6 months for areas without adequate water fluoridation',
      'Counsel parents about oral hygiene and limiting sugary foods/drinks',
      'Refer to dental home by age 1',
    ],
    approach: 'Apply fluoride varnish during well-child visits. Educate parents on proper brushing, limiting juice and sugary snacks, and avoiding bottle in bed.',
    resources: [
      'AAP Oral Health Risk Assessment Tool',
      'Smiles for Life curriculum',
      'CDC fluoridation recommendations'
    ],
    references: ['USPSTF 2021']
  },
  {
    id: 'breastfeeding_support',
    name: 'Breastfeeding Support and Counseling',
    category: 'other',
    population: 'Pregnant and postpartum persons',
    evidenceGrade: 'B',
    keyPoints: [
      'Provide interventions during pregnancy and after birth to support breastfeeding',
      'Combine individual support with group education',
      'Address common challenges (latch, positioning, supply concerns)',
      'Continue support throughout postpartum period',
      'Breastfeeding reduces infant infections and maternal postpartum depression',
    ],
    approach: 'Prenatal education on benefits and techniques. Early postpartum assessment and troubleshooting. Referral to lactation consultants as needed.',
    resources: [
      'WIC breastfeeding support',
      'La Leche League',
      'International Board Certified Lactation Consultant locator'
    ],
    references: ['USPSTF 2016']
  },
  {
    id: 'skin_cancer_prevention',
    name: 'Skin Cancer Prevention Counseling',
    category: 'other',
    population: 'Young adults, adolescents, children, and parents with fair skin',
    evidenceGrade: 'B',
    keyPoints: [
      'Counsel fair-skinned individuals ages 6 months-24 years about sun protection',
      'Minimize UV exposure, especially during midday',
      'Use broad-spectrum sunscreen SPF ≥30',
      'Wear protective clothing and wide-brimmed hats',
      'Avoid tanning beds',
    ],
    approach: 'Brief counseling on sun-protective behaviors, particularly for those with fair skin types who burn easily.',
    resources: [
      'CDC Skin Cancer Prevention',
      'Skin Cancer Foundation',
      'AAD sun safety resources'
    ],
    references: ['USPSTF 2018']
  },
  {
    id: 'sti_prevention',
    name: 'STI Prevention Counseling',
    category: 'other',
    population: 'Sexually active adolescents and adults at increased risk',
    evidenceGrade: 'B',
    keyPoints: [
      'Behavioral counseling reduces risk of STIs',
      'Discuss abstinence, mutual monogamy, and barrier methods',
      'Address number of partners and partner selection',
      'Promote consistent condom use',
      'Offer pre-exposure prophylaxis (PrEP) for HIV when appropriate',
    ],
    approach: 'Risk assessment and individualized counseling on safer sex practices. Discuss barriers to condom use and strategies to overcome them.',
    resources: [
      'CDC STI Treatment Guidelines',
      'Planned Parenthood resources',
      'GetTested locator (gettested.cdc.gov)'
    ],
    references: ['USPSTF 2020']
  },
  {
    id: 'aspirin_cvd_prevention',
    name: 'Aspirin for CVD Prevention',
    category: 'other',
    population: 'Adults 40-59 with ≥10% 10-year CVD risk',
    evidenceGrade: 'C',
    keyPoints: [
      'Individualized decision for adults 40-59 with ≥10% 10-year CVD risk',
      'Small net benefit; shared decision-making essential',
      'Not recommended for adults ≥60 to prevent CVD',
      'Consider bleeding risk vs. CVD risk reduction',
      'Typical dose is 75-100 mg daily',
    ],
    approach: 'Calculate 10-year CVD risk using pooled cohort equations. Discuss benefits (reduced MI) vs. harms (increased bleeding). Patient values and preferences drive decision.',
    resources: [
      'ASCVD Risk Estimator Plus (ACC/AHA)',
      'USPSTF Aspirin Decision Aid',
    ],
    references: ['USPSTF 2022']
  },
];
