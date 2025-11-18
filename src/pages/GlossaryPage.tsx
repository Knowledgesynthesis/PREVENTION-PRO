import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Search, BookOpen } from 'lucide-react';

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'USPSTF',
    definition: 'U.S. Preventive Services Task Force - An independent panel of experts in primary care and prevention that systematically reviews the evidence and makes recommendations about clinical preventive services.',
    category: 'Organizations',
  },
  {
    term: 'ACIP',
    definition: 'Advisory Committee on Immunization Practices - A group of medical and public health experts that develops recommendations on how to use vaccines to control diseases in the United States.',
    category: 'Organizations',
  },
  {
    term: 'ACOG',
    definition: 'American College of Obstetricians and Gynecologists - Professional organization for physicians specializing in obstetrics and gynecology, providing evidence-based guidelines.',
    category: 'Organizations',
  },
  {
    term: 'Grade A Recommendation',
    definition: 'USPSTF recommends the service. There is high certainty that the net benefit is substantial.',
    category: 'Evidence Grades',
  },
  {
    term: 'Grade B Recommendation',
    definition: 'USPSTF recommends the service. There is high certainty that the net benefit is moderate, or there is moderate certainty that the net benefit is moderate to substantial.',
    category: 'Evidence Grades',
  },
  {
    term: 'Grade C Recommendation',
    definition: 'USPSTF recommends selectively offering or providing this service to individual patients based on professional judgment and patient preferences. There is at least moderate certainty that the net benefit is small.',
    category: 'Evidence Grades',
  },
  {
    term: 'Grade D Recommendation',
    definition: 'USPSTF recommends against the service. There is moderate or high certainty that the service has no net benefit or that the harms outweigh the benefits.',
    category: 'Evidence Grades',
  },
  {
    term: 'Grade I Statement',
    definition: 'The USPSTF concludes that the current evidence is insufficient to assess the balance of benefits and harms of the service. Evidence is lacking, of poor quality, or conflicting.',
    category: 'Evidence Grades',
  },
  {
    term: 'Screening',
    definition: 'The use of tests or examinations to detect disease in asymptomatic individuals to enable earlier intervention and management to reduce morbidity and mortality.',
    category: 'General Terms',
  },
  {
    term: 'Shared Decision-Making',
    definition: 'A process in which clinicians and patients work together to make decisions and select tests, treatments, and care plans based on clinical evidence that balances risks and expected outcomes with patient preferences and values.',
    category: 'General Terms',
  },
  {
    term: 'Primary Prevention',
    definition: 'Interventions that prevent disease before it occurs, such as vaccinations, health education, and lifestyle modifications.',
    category: 'Prevention Levels',
  },
  {
    term: 'Secondary Prevention',
    definition: 'Early detection and treatment of disease before symptoms appear, typically through screening programs (e.g., mammography, colonoscopy).',
    category: 'Prevention Levels',
  },
  {
    term: 'Tertiary Prevention',
    definition: 'Management of established disease to prevent complications and improve quality of life (e.g., cardiac rehabilitation after MI).',
    category: 'Prevention Levels',
  },
  {
    term: 'Sensitivity',
    definition: 'The proportion of people with disease who have a positive test result (true positive rate). High sensitivity means few false negatives.',
    category: 'Screening Metrics',
  },
  {
    term: 'Specificity',
    definition: 'The proportion of people without disease who have a negative test result (true negative rate). High specificity means few false positives.',
    category: 'Screening Metrics',
  },
  {
    term: 'Positive Predictive Value (PPV)',
    definition: 'The proportion of positive test results that are true positives. Depends on disease prevalence.',
    category: 'Screening Metrics',
  },
  {
    term: 'Negative Predictive Value (NPV)',
    definition: 'The proportion of negative test results that are true negatives. Depends on disease prevalence.',
    category: 'Screening Metrics',
  },
  {
    term: 'Lead Time Bias',
    definition: 'The apparent increase in survival time from diagnosis to death that results from earlier detection by screening, without actually prolonging life.',
    category: 'Screening Bias',
  },
  {
    term: 'Length Time Bias',
    definition: 'Screening tends to detect slower-growing, less aggressive cancers (which have better outcomes) more often than fast-growing cancers, making screening appear more beneficial than it is.',
    category: 'Screening Bias',
  },
  {
    term: 'Overdiagnosis',
    definition: 'Detection by screening of disease that would never have caused symptoms or death during a person\'s lifetime in the absence of screening.',
    category: 'Screening Harms',
  },
  {
    term: 'FIT',
    definition: 'Fecal Immunochemical Test - A stool test that detects hidden blood in the stool, used for colorectal cancer screening. More specific than guaiac-based tests.',
    category: 'Screening Tests',
  },
  {
    term: 'LDCT',
    definition: 'Low-Dose Computed Tomography - A type of CT scan that uses lower radiation doses, recommended for lung cancer screening in high-risk individuals.',
    category: 'Screening Tests',
  },
  {
    term: 'HPV',
    definition: 'Human Papillomavirus - A virus that causes most cases of cervical cancer. HPV testing is used in cervical cancer screening for adults.',
    category: 'Infections',
  },
  {
    term: 'Pap Smear',
    definition: 'Papanicolaou test - A procedure to collect cells from the cervix to screen for cervical cancer and precancerous changes.',
    category: 'Screening Tests',
  },
  {
    term: 'Co-testing',
    definition: 'Simultaneous use of Pap smear (cytology) and HPV testing for cervical cancer screening in individuals ages 30-65.',
    category: 'Screening Tests',
  },
  {
    term: 'Mammography',
    definition: 'X-ray imaging of the breast used to screen for breast cancer. Can be 2D (standard) or 3D (tomosynthesis).',
    category: 'Screening Tests',
  },
  {
    term: 'Pack-Year',
    definition: 'A way to measure smoking exposure. One pack-year equals smoking one pack of cigarettes per day for one year. Used to determine lung cancer screening eligibility.',
    category: 'Risk Calculation',
  },
  {
    term: 'ASCVD Risk',
    definition: 'Atherosclerotic Cardiovascular Disease Risk - 10-year risk of heart attack or stroke, calculated using the Pooled Cohort Equations. Used to guide statin and aspirin decisions.',
    category: 'Risk Calculation',
  },
  {
    term: 'Tdap',
    definition: 'Tetanus, Diphtheria, and acellular Pertussis vaccine - Given to adolescents and adults, including during each pregnancy to protect newborns from pertussis.',
    category: 'Vaccines',
  },
  {
    term: 'PCV',
    definition: 'Pneumococcal Conjugate Vaccine - Protects against Streptococcus pneumoniae. PCV15 and PCV20 are newer versions recommended for adults ≥65.',
    category: 'Vaccines',
  },
  {
    term: 'PPSV23',
    definition: 'Pneumococcal Polysaccharide Vaccine - Covers 23 serotypes of pneumococcus. May be used in sequence with PCV15 in adults ≥65.',
    category: 'Vaccines',
  },
  {
    term: 'Shingrix',
    definition: 'Recombinant zoster vaccine - Recommended for adults ≥50 to prevent herpes zoster (shingles). More effective than the older live vaccine.',
    category: 'Vaccines',
  },
  {
    term: 'Neural Tube Defect',
    definition: 'Birth defects of the brain and spine (e.g., spina bifida, anencephaly). Risk reduced by 50-70% with folic acid supplementation before and during early pregnancy.',
    category: 'Prenatal',
  },
  {
    term: 'Rh Immunoglobulin (RhoGAM)',
    definition: 'Medication given to Rh-negative pregnant individuals to prevent hemolytic disease of the newborn. Given at 28 weeks and within 72 hours after delivery if infant is Rh-positive.',
    category: 'Prenatal',
  },
  {
    term: 'GBS',
    definition: 'Group B Streptococcus - Bacteria screened for at 36-37 weeks of pregnancy. Intrapartum antibiotics given if positive to prevent neonatal infection.',
    category: 'Prenatal',
  },
  {
    term: 'Gestational Diabetes',
    definition: 'Diabetes diagnosed during pregnancy. Screened for at 24-28 weeks using glucose tolerance testing.',
    category: 'Prenatal',
  },
  {
    term: 'AUDIT',
    definition: 'Alcohol Use Disorders Identification Test - A validated screening questionnaire for unhealthy alcohol use.',
    category: 'Screening Tools',
  },
  {
    term: 'PHQ-9',
    definition: 'Patient Health Questionnaire-9 - A validated 9-item tool for screening and monitoring depression severity.',
    category: 'Screening Tools',
  },
  {
    term: '5 A\'s Framework',
    definition: 'Tobacco cessation counseling approach: Ask about tobacco use, Advise to quit, Assess willingness, Assist with quit plan, Arrange follow-up.',
    category: 'Counseling',
  },
];

export default function GlossaryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = glossaryTerms.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categorizedTerms = filteredTerms.reduce((acc, term) => {
    if (!acc[term.category]) {
      acc[term.category] = [];
    }
    acc[term.category].push(term);
    return acc;
  }, {} as Record<string, GlossaryTerm[]>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
          <BookOpen className="h-8 w-8" />
          <span>Glossary</span>
        </h1>
        <p className="text-muted-foreground mt-2">
          Key terms and definitions in preventive medicine
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search terms, definitions, or categories..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        Showing {filteredTerms.length} of {glossaryTerms.length} terms
      </div>

      {/* Categorized Terms */}
      <div className="space-y-6">
        {Object.entries(categorizedTerms)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([category, terms]) => (
            <div key={category}>
              <h2 className="text-xl font-semibold mb-3">{category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {terms
                  .sort((a, b) => a.term.localeCompare(b.term))
                  .map((term, idx) => (
                    <AccordionItem key={idx} value={`${category}-${idx}`}>
                      <AccordionTrigger className="text-left font-semibold">
                        {term.term}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm text-muted-foreground">{term.definition}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </div>
          ))}
      </div>

      {filteredTerms.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No terms found matching "{searchTerm}"
          </CardContent>
        </Card>
      )}
    </div>
  );
}
