import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cases } from '@/data/cases';
import { CaseScenario, CaseQuestion } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, XCircle, User, FileText, ArrowRight, ArrowLeft } from 'lucide-react';

function PatientInfo({ caseData }: { caseData: CaseScenario }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <User className="h-5 w-5" />
          <span>Patient Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <span className="font-semibold">Age:</span> {caseData.patientInfo.age} years
        </div>
        <div>
          <span className="font-semibold">Sex:</span> {caseData.patientInfo.sex}
        </div>
        {caseData.patientInfo.medicalHistory.length > 0 && (
          <div>
            <span className="font-semibold">Medical History:</span>
            <ul className="list-disc list-inside mt-1">
              {caseData.patientInfo.medicalHistory.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {caseData.patientInfo.socialHistory.length > 0 && (
          <div>
            <span className="font-semibold">Social History:</span>
            <ul className="list-disc list-inside mt-1">
              {caseData.patientInfo.socialHistory.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {caseData.patientInfo.familyHistory.length > 0 && (
          <div>
            <span className="font-semibold">Family History:</span>
            <ul className="list-disc list-inside mt-1">
              {caseData.patientInfo.familyHistory.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function QuestionCard({
  question,
  onAnswer,
  answered,
  selectedAnswer,
}: {
  question: CaseQuestion;
  onAnswer: (answer: number) => void;
  answered: boolean;
  selectedAnswer: number | null;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options.map((option, idx) => {
            const isSelected = selectedAnswer === idx;
            const isCorrect = idx === question.correctAnswer;
            const showFeedback = answered;

            let buttonVariant: 'outline' | 'default' | 'destructive' | 'secondary' = 'outline';
            if (showFeedback) {
              if (isCorrect) {
                buttonVariant = 'default';
              } else if (isSelected && !isCorrect) {
                buttonVariant = 'destructive';
              }
            } else if (isSelected) {
              buttonVariant = 'secondary';
            }

            return (
              <Button
                key={idx}
                variant={buttonVariant}
                className="w-full justify-start text-left h-auto py-3 px-4"
                onClick={() => !answered && onAnswer(idx)}
                disabled={answered}
              >
                <div className="flex items-center space-x-2 w-full">
                  <span className="font-semibold">{String.fromCharCode(65 + idx)}.</span>
                  <span className="flex-1">{option}</span>
                  {showFeedback && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                  {showFeedback && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
                </div>
              </Button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-4 p-4 rounded-lg bg-muted">
            <p className="font-semibold mb-2">Explanation:</p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CaseViewer({ caseData }: { caseData: CaseScenario }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(caseData.questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const { markCaseCompleted } = useAppStore();

  const handleAnswer = (answer: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const canGoNext = currentQuestion < caseData.questions.length - 1;
  const canGoPrev = currentQuestion > 0;
  const currentAnswered = answers[currentQuestion] !== null;
  const allAnswered = answers.every((a) => a !== null);

  const handleFinish = () => {
    setShowResults(true);
    markCaseCompleted(caseData.id);
  };

  const correctCount = answers.filter(
    (answer, idx) => answer === caseData.questions[idx].correctAnswer
  ).length;

  if (showResults) {
    return (
      <div className="space-y-6">
        <Card className="border-primary">
          <CardHeader>
            <CardTitle>Case Complete!</CardTitle>
            <CardDescription>Review your performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl font-bold">
                {correctCount} / {caseData.questions.length}
              </div>
              <p className="text-muted-foreground">Questions Correct</p>
              <div className="text-lg font-semibold">
                {Math.round((correctCount / caseData.questions.length) * 100)}%
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Learning Points</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {caseData.learningPoints.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button onClick={() => {
            setShowResults(false);
            setAnswers(new Array(caseData.questions.length).fill(null));
            setCurrentQuestion(0);
          }}>
            Retry Case
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PatientInfo caseData={caseData} />

      <div className="flex items-center justify-between">
        <Badge>
          Question {currentQuestion + 1} of {caseData.questions.length}
        </Badge>
        <Badge variant="outline">
          Category: {caseData.questions[currentQuestion].category}
        </Badge>
      </div>

      <QuestionCard
        question={caseData.questions[currentQuestion]}
        onAnswer={handleAnswer}
        answered={currentAnswered}
        selectedAnswer={answers[currentQuestion]}
      />

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentQuestion(currentQuestion - 1)}
          disabled={!canGoPrev}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {canGoNext ? (
          <Button
            onClick={() => setCurrentQuestion(currentQuestion + 1)}
            disabled={!currentAnswered}
          >
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleFinish} disabled={!allAnswered}>
            Finish Case
          </Button>
        )}
      </div>
    </div>
  );
}

export default function CasesPage() {
  const [selectedCase, setSelectedCase] = useState<CaseScenario | null>(null);
  const { progress } = useAppStore();

  if (selectedCase) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{selectedCase.title}</h1>
            <p className="text-muted-foreground mt-2">{selectedCase.description}</p>
          </div>
          <Button variant="outline" onClick={() => setSelectedCase(null)}>
            Back to Cases
          </Button>
        </div>

        <CaseViewer caseData={selectedCase} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
          <FileText className="h-8 w-8" />
          <span>Case Studies</span>
        </h1>
        <p className="text-muted-foreground mt-2">
          Practice preventive care with synthetic patient scenarios
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cases.map((caseData) => {
          const isCompleted = progress.casesCompleted.includes(caseData.id);
          return (
            <Card key={caseData.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="flex items-center space-x-2">
                      <span>{caseData.title}</span>
                      {isCompleted && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                    </CardTitle>
                    <CardDescription>{caseData.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>
                    {caseData.patientInfo.age}y {caseData.patientInfo.sex}
                  </span>
                  <span>•</span>
                  <span>{caseData.questions.length} questions</span>
                </div>

                <Button className="w-full" onClick={() => setSelectedCase(caseData)}>
                  {isCompleted ? 'Review Case' : 'Start Case'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
