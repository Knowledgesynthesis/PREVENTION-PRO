import { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { assessmentQuestions } from '@/data/assessments';
import { AssessmentQuestion } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { CheckCircle2, XCircle, BookOpen, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

function QuizQuestion({
  question,
  onAnswer,
  answered,
  selectedAnswer,
}: {
  question: AssessmentQuestion;
  onAnswer: (answer: number) => void;
  answered: boolean;
  selectedAnswer: number | null;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg flex-1">{question.question}</CardTitle>
          <Badge variant="outline">{question.difficulty}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {question.options?.map((option, idx) => {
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
          <div className="mt-4 p-4 rounded-lg bg-muted space-y-2">
            <p className="font-semibold mb-2">Explanation:</p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
            {question.references && question.references.length > 0 && (
              <p className="text-xs text-muted-foreground mt-2">
                <span className="font-semibold">References:</span> {question.references.join(', ')}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AssessmentPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const { recordAssessmentScore } = useAppStore();

  const filteredQuestions = useMemo(() => {
    return assessmentQuestions.filter((q) => {
      const categoryMatch = selectedCategory === 'all' || q.category === selectedCategory;
      const difficultyMatch = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
      return categoryMatch && difficultyMatch;
    });
  }, [selectedCategory, selectedDifficulty]);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleAnswer = (answer: number) => {
    if (answered) return;
    setSelectedAnswer(answer);
    setAnswered(true);
    const isCorrect = answer === currentQuestion.correctAnswer;
    recordAssessmentScore(currentQuestion.id, isCorrect);
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setQuizStarted(false);
  };

  const progress = ((currentQuestionIndex + 1) / filteredQuestions.length) * 100;

  if (!quizStarted) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
            <BookOpen className="h-8 w-8" />
            <span>Assessment & Quiz</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Test your knowledge of preventive medicine guidelines
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Customize Your Quiz</CardTitle>
            <CardDescription>Select category and difficulty level</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold">Category</label>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="grid grid-cols-2 lg:grid-cols-5 w-full">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="screening">Screening</TabsTrigger>
                  <TabsTrigger value="vaccine">Vaccines</TabsTrigger>
                  <TabsTrigger value="counseling">Counseling</TabsTrigger>
                  <TabsTrigger value="prenatal">Prenatal</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold">Difficulty</label>
              <Tabs value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <TabsList className="grid grid-cols-4 w-full">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="beginner">Beginner</TabsTrigger>
                  <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                {filteredQuestions.length} questions available
              </div>
              <Button
                size="lg"
                onClick={() => setQuizStarted(true)}
                disabled={filteredQuestions.length === 0}
              >
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle>Question Bank Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Questions</p>
                <p className="text-2xl font-bold">{assessmentQuestions.length}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Screening</p>
                <p className="text-2xl font-bold">
                  {assessmentQuestions.filter((q) => q.category === 'screening').length}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Vaccines</p>
                <p className="text-2xl font-bold">
                  {assessmentQuestions.filter((q) => q.category === 'vaccine').length}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Counseling</p>
                <p className="text-2xl font-bold">
                  {assessmentQuestions.filter((q) => q.category === 'counseling').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quiz in Progress</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Question {currentQuestionIndex + 1} of {filteredQuestions.length}
          </p>
        </div>
        <Button variant="outline" onClick={handleRestart}>
          Exit Quiz
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} />
      </div>

      {currentQuestion && (
        <>
          <QuizQuestion
            question={currentQuestion}
            onAnswer={handleAnswer}
            answered={answered}
            selectedAnswer={selectedAnswer}
          />

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentQuestionIndex === filteredQuestions.length - 1 || !answered}
            >
              {currentQuestionIndex === filteredQuestions.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
