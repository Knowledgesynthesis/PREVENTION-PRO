import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { counselingTopics } from '@/data/counseling';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, ExternalLink } from 'lucide-react';

function getEvidenceColor(grade: string): string {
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

export default function CounselingPage() {
  const { progress, markCounselingCompleted } = useAppStore();

  const categorizedTopics = {
    smoking: counselingTopics.filter((t) => t.category === 'smoking'),
    alcohol: counselingTopics.filter((t) => t.category === 'alcohol'),
    diet: counselingTopics.filter((t) => t.category === 'diet'),
    exercise: counselingTopics.filter((t) => t.category === 'exercise'),
    safety: counselingTopics.filter((t) => t.category === 'safety'),
    other: counselingTopics.filter((t) => t.category === 'other'),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Behavioral Counseling</h1>
        <p className="text-muted-foreground mt-2">
          Evidence-based counseling strategies for health promotion
        </p>
      </div>

      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle>About Behavioral Counseling</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            The USPSTF recommends various behavioral counseling interventions to promote healthy
            behaviors and prevent disease. These interventions are graded based on the strength of
            evidence for their effectiveness.
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge className={getEvidenceColor('A')}>Grade A - Strongly Recommended</Badge>
            <Badge className={getEvidenceColor('B')}>Grade B - Recommended</Badge>
            <Badge className={getEvidenceColor('C')}>Grade C - Individualized Decision</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Counseling Topics by Category */}
      <div className="space-y-6">
        {Object.entries(categorizedTopics).map(([category, topics]) => {
          if (topics.length === 0) return null;

          return (
            <div key={category}>
              <h2 className="text-2xl font-semibold mb-4 capitalize">{category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {topics.map((topic) => {
                  const isCompleted = progress.counselingCompleted.includes(topic.id);
                  return (
                    <AccordionItem key={topic.id} value={topic.id}>
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center justify-between flex-1 pr-4">
                          <div className="flex items-center space-x-3">
                            <span className="font-semibold">{topic.name}</span>
                            {isCompleted && (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            )}
                          </div>
                          <Badge className={getEvidenceColor(topic.evidenceGrade)}>
                            Grade {topic.evidenceGrade}
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div>
                            <p className="text-sm font-semibold mb-1">Population</p>
                            <p className="text-sm text-muted-foreground">{topic.population}</p>
                          </div>

                          <div>
                            <p className="text-sm font-semibold mb-2">Key Points</p>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                              {topic.keyPoints.map((point, idx) => (
                                <li key={idx}>{point}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="text-sm font-semibold mb-1">Approach</p>
                            <p className="text-sm text-muted-foreground">{topic.approach}</p>
                          </div>

                          {topic.resources && topic.resources.length > 0 && (
                            <div>
                              <p className="text-sm font-semibold mb-2">Resources</p>
                              <ul className="space-y-1">
                                {topic.resources.map((resource, idx) => (
                                  <li key={idx} className="text-sm text-muted-foreground flex items-center space-x-1">
                                    <ExternalLink className="h-3 w-3" />
                                    <span>{resource}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {topic.references && topic.references.length > 0 && (
                            <div className="text-xs text-muted-foreground">
                              <span className="font-semibold">References:</span>{' '}
                              {topic.references.join(', ')}
                            </div>
                          )}

                          <Button
                            variant={isCompleted ? 'outline' : 'default'}
                            size="sm"
                            onClick={() => markCounselingCompleted(topic.id)}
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
            </div>
          );
        })}
      </div>
    </div>
  );
}
