import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { screenings } from '@/data/screenings';
import { Screening, ScreeningCategory } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

// const ageGroups: AgeGroup[] = ['18-39', '40-49', '50-64', '65-74', '75+'];
const categories: { value: ScreeningCategory; label: string }[] = [
  { value: 'cancer', label: 'Cancer' },
  { value: 'cardiovascular', label: 'Cardiovascular' },
  { value: 'metabolic', label: 'Metabolic' },
  { value: 'infectious', label: 'Infectious' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'other', label: 'Other' },
];

function getEvidenceColor(grade: string): string {
  switch (grade) {
    case 'A':
      return 'bg-green-500';
    case 'B':
      return 'bg-blue-500';
    case 'C':
      return 'bg-yellow-500';
    case 'D':
      return 'bg-orange-500';
    case 'I':
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
}

function ScreeningCard({ screening }: { screening: Screening }) {
  const { progress, markScreeningCompleted } = useAppStore();
  const isCompleted = progress.screeningsCompleted.includes(screening.id);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg">{screening.name}</CardTitle>
            <CardDescription>{screening.population}</CardDescription>
          </div>
          <Badge className={getEvidenceColor(screening.evidenceGrade)}>
            Grade {screening.evidenceGrade}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-semibold">Modality:</span> {screening.modality}
          </div>
          <div>
            <span className="font-semibold">Interval:</span> {screening.interval}
          </div>
          {screening.notes && (
            <div>
              <span className="font-semibold">Notes:</span> {screening.notes}
            </div>
          )}
          {screening.riskFactors && screening.riskFactors.length > 0 && (
            <div>
              <span className="font-semibold">Risk Factors:</span>
              <ul className="list-disc list-inside mt-1">
                {screening.riskFactors.map((factor, idx) => (
                  <li key={idx}>{factor}</li>
                ))}
              </ul>
            </div>
          )}
          {screening.references && screening.references.length > 0 && (
            <div className="text-xs text-muted-foreground">
              <span className="font-semibold">References:</span>{' '}
              {screening.references.join(', ')}
            </div>
          )}
        </div>

        <Button
          variant={isCompleted ? 'outline' : 'default'}
          size="sm"
          className="w-full"
          onClick={() => markScreeningCompleted(screening.id)}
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
      </CardContent>
    </Card>
  );
}

export default function ScreeningPage() {
  const [selectedCategory, setSelectedCategory] = useState<ScreeningCategory>('cancer');

  const filteredScreenings = screenings.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Cancer Screening & Prevention</h1>
        <p className="text-muted-foreground mt-2">
          Evidence-based screening guidelines from USPSTF
        </p>
      </div>

      {/* Evidence Grade Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">USPSTF Evidence Grades</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-500">Grade A</Badge>
              <span>High certainty of substantial net benefit</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-blue-500">Grade B</Badge>
              <span>High certainty of moderate net benefit</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-yellow-500">Grade C</Badge>
              <span>Individualized decision-making</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-orange-500">Grade D</Badge>
              <span>Not recommended</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-gray-500">Grade I</Badge>
              <span>Insufficient evidence</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ScreeningCategory)}>
        <TabsList className="grid grid-cols-3 lg:grid-cols-6 w-full">
          {categories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.value} value={cat.value} className="mt-6">
            {filteredScreenings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredScreenings.map((screening) => (
                  <ScreeningCard key={screening.id} screening={screening} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No screenings available in this category
                </CardContent>
              </Card>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
