import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { prenatalGuidance } from '@/data/prenatal';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, Baby, Calendar, AlertCircle } from 'lucide-react';

function getEvidenceColor(grade?: string): string {
  switch (grade) {
    case 'A':
      return 'bg-green-500';
    case 'B':
      return 'bg-blue-500';
    case 'C':
      return 'bg-yellow-500';
    default:
      return 'bg-gray-500';
  }
}

export default function PrenatalPage() {
  const { progress, markPrenatalCompleted } = useAppStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
          <Baby className="h-8 w-8" />
          <span>Prenatal Prevention & Counseling</span>
        </h1>
        <p className="text-muted-foreground mt-2">
          ACOG, USPSTF, and CDC guidelines for prenatal screening and prevention
        </p>
      </div>

      {/* Overview Card */}
      <Card className="border-pink-500/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-pink-500" />
            <span>Prenatal Care Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Comprehensive prenatal care includes screening for infections, genetic conditions,
            gestational diabetes, and provision of preventive interventions including vitamins,
            vaccines, and counseling.
          </p>
          <p>
            This section covers evidence-based recommendations from ACOG (American College of
            Obstetricians and Gynecologists), USPSTF, and CDC for prenatal prevention.
          </p>
        </CardContent>
      </Card>

      {/* Prenatal Topics */}
      <Accordion type="single" collapsible className="w-full">
        {prenatalGuidance.map((guidance) => {
          const isCompleted = progress.prenatalCompleted.includes(guidance.id);
          return (
            <AccordionItem key={guidance.id} value={guidance.id}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center justify-between flex-1 pr-4">
                  <div className="flex items-center space-x-3">
                    <span className="font-semibold text-left">{guidance.topic}</span>
                    {isCompleted && (
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  {guidance.evidenceGrade && (
                    <Badge className={getEvidenceColor(guidance.evidenceGrade)}>
                      Grade {guidance.evidenceGrade}
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-2">
                  <div className="flex items-start space-x-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <span className="font-semibold">Timing:</span>{' '}
                      <span className="text-muted-foreground">{guidance.timing}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-1">Recommendation</p>
                    <p className="text-sm text-muted-foreground">{guidance.recommendation}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-1">Rationale</p>
                    <p className="text-sm text-muted-foreground">{guidance.rationale}</p>
                  </div>

                  {guidance.notes && guidance.notes.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold mb-2">Additional Notes</p>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {guidance.notes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {guidance.references && guidance.references.length > 0 && (
                    <div className="text-xs text-muted-foreground">
                      <span className="font-semibold">References:</span>{' '}
                      {guidance.references.join(', ')}
                    </div>
                  )}

                  <Button
                    variant={isCompleted ? 'outline' : 'default'}
                    size="sm"
                    onClick={() => markPrenatalCompleted(guidance.id)}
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

      {/* Quick Reference Card */}
      <Card>
        <CardHeader>
          <CardTitle>Prenatal Visit Timeline Quick Reference</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div>
            <span className="font-semibold">First Visit:</span> Comprehensive labs, folic acid
            counseling, dating ultrasound
          </div>
          <div>
            <span className="font-semibold">12-16 weeks:</span> Cell-free DNA or first trimester
            screen if desired
          </div>
          <div>
            <span className="font-semibold">18-22 weeks:</span> Anatomy ultrasound
          </div>
          <div>
            <span className="font-semibold">24-28 weeks:</span> Gestational diabetes screening, Rh
            antibody screen
          </div>
          <div>
            <span className="font-semibold">27-36 weeks:</span> Tdap vaccine
          </div>
          <div>
            <span className="font-semibold">32-36 weeks:</span> RSV vaccine (seasonal)
          </div>
          <div>
            <span className="font-semibold">36-37 weeks:</span> Group B Strep screening
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
