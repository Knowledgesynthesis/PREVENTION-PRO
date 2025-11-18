import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { vaccines } from '@/data/vaccines';
import { AgeGroup } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const ageCategories = [
  { value: 'pediatric', label: 'Pediatric (0-11 years)', ages: ['0-1', '1-4', '5-11'] as AgeGroup[] },
  { value: 'adolescent', label: 'Adolescent (12-17 years)', ages: ['12-17'] as AgeGroup[] },
  { value: 'adult', label: 'Adult (18+ years)', ages: ['18-39', '40-49', '50-64', '65-74', '75+'] as AgeGroup[] },
  { value: 'pregnancy', label: 'Pregnancy', ages: ['18-39', '40-49'] as AgeGroup[] },
];

export default function VaccinesPage() {
  const [selectedCategory, setSelectedCategory] = useState('pediatric');
  const { progress, markVaccineCompleted } = useAppStore();

  const filteredVaccines = vaccines.filter((v) => {
    const category = ageCategories.find((c) => c.value === selectedCategory);
    if (!category) return false;

    // Special handling for pregnancy vaccines
    if (selectedCategory === 'pregnancy') {
      return v.targetGroup.toLowerCase().includes('pregnan');
    }

    return v.ageGroups.some((age) => category.ages.includes(age));
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Vaccination Schedules</h1>
        <p className="text-muted-foreground mt-2">
          ACIP/CDC immunization recommendations across the lifespan
        </p>
      </div>

      {/* Info Card */}
      <Card className="border-primary/50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Important Note</p>
              <p className="text-sm text-muted-foreground">
                This content is based on ACIP/CDC immunization schedules. Always refer to current
                guidelines for the most up-to-date recommendations and check for individual
                contraindications.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full">
          {ageCategories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label.split('(')[0].trim()}
            </TabsTrigger>
          ))}
        </TabsList>

        {ageCategories.map((cat) => (
          <TabsContent key={cat.value} value={cat.value} className="mt-6">
            <div className="space-y-4">
              {filteredVaccines.length > 0 ? (
                <Accordion type="single" collapsible className="w-full">
                  {filteredVaccines.map((vaccine) => {
                    const isCompleted = progress.vaccinesCompleted.includes(vaccine.id);
                    return (
                      <AccordionItem key={vaccine.id} value={vaccine.id}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center justify-between flex-1 pr-4">
                            <div className="flex items-center space-x-3">
                              <span className="font-semibold">{vaccine.name}</span>
                              {isCompleted && (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              )}
                            </div>
                            <Badge variant="outline">{vaccine.doses} dose{vaccine.doses > 1 ? 's' : ''}</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4 pt-2">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-semibold mb-1">Target Group</p>
                                <p className="text-sm text-muted-foreground">{vaccine.targetGroup}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1">Timing</p>
                                <p className="text-sm text-muted-foreground">{vaccine.timing}</p>
                              </div>
                            </div>

                            {vaccine.interval && (
                              <div>
                                <p className="text-sm font-semibold mb-1">Interval Between Doses</p>
                                <p className="text-sm text-muted-foreground">{vaccine.interval}</p>
                              </div>
                            )}

                            {vaccine.notes && (
                              <div>
                                <p className="text-sm font-semibold mb-1">Notes</p>
                                <p className="text-sm text-muted-foreground">{vaccine.notes}</p>
                              </div>
                            )}

                            {vaccine.contraindications && vaccine.contraindications.length > 0 && (
                              <div>
                                <p className="text-sm font-semibold mb-1 text-orange-500">Contraindications</p>
                                <ul className="list-disc list-inside text-sm text-muted-foreground">
                                  {vaccine.contraindications.map((ci, idx) => (
                                    <li key={idx}>{ci}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {vaccine.specialPopulations && vaccine.specialPopulations.length > 0 && (
                              <div>
                                <p className="text-sm font-semibold mb-1">Special Populations</p>
                                <div className="space-y-2">
                                  {vaccine.specialPopulations.map((sp, idx) => (
                                    <div key={idx} className="text-sm">
                                      <span className="font-medium">{sp.group}:</span>{' '}
                                      <span className="text-muted-foreground">{sp.recommendation}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {vaccine.references && vaccine.references.length > 0 && (
                              <div className="text-xs text-muted-foreground">
                                <span className="font-semibold">References:</span>{' '}
                                {vaccine.references.join(', ')}
                              </div>
                            )}

                            <Button
                              variant={isCompleted ? 'outline' : 'default'}
                              size="sm"
                              onClick={() => markVaccineCompleted(vaccine.id)}
                            >
                              {isCompleted ? (
                                <>
                                  <CheckCircle2 className="h-4 w-4 mr-2" />
                                  Completed
                                </>
                              ) : (
                                'Mark as Reviewed'
                              )}
                            </Button>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    No vaccines available for this category
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
