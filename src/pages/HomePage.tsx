import { Link } from 'react-router-dom';
import {
  Activity,
  Syringe,
  MessageSquare,
  Baby,
  FileText,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import { screenings } from '@/data/screenings';
import { vaccines } from '@/data/vaccines';
import { counselingTopics } from '@/data/counseling';
import { prenatalGuidance } from '@/data/prenatal';

export default function HomePage() {
  const { progress } = useAppStore();

  const totalItems =
    screenings.length + vaccines.length + counselingTopics.length + prenatalGuidance.length;
  const completedItems =
    progress.screeningsCompleted.length +
    progress.vaccinesCompleted.length +
    progress.counselingCompleted.length +
    progress.prenatalCompleted.length;

  const overallProgress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  const modules = [
    {
      title: 'Cancer Screening',
      description: 'USPSTF screening guidelines for breast, cervical, colorectal, and lung cancer',
      icon: Activity,
      path: '/screening',
      color: 'text-blue-500',
    },
    {
      title: 'Vaccination Schedules',
      description: 'ACIP/CDC vaccine recommendations for all age groups',
      icon: Syringe,
      path: '/vaccines',
      color: 'text-green-500',
    },
    {
      title: 'Behavioral Counseling',
      description: 'Evidence-based counseling for smoking, diet, alcohol, and more',
      icon: MessageSquare,
      path: '/counseling',
      color: 'text-purple-500',
    },
    {
      title: 'Prenatal Counseling',
      description: 'ACOG prenatal prevention, screening, and vaccination guidance',
      icon: Baby,
      path: '/prenatal',
      color: 'text-pink-500',
    },
    {
      title: 'Case Studies',
      description: 'Synthetic patient scenarios to practice preventive care',
      icon: FileText,
      path: '/cases',
      color: 'text-orange-500',
    },
    {
      title: 'Assessment',
      description: 'Test your knowledge with MCQs and clinical scenarios',
      icon: BookOpen,
      path: '/assessment',
      color: 'text-red-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Welcome to Prevention Pro
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Master preventive medicine through evidence-based screening guidelines, vaccination
          schedules, and behavioral counseling strategies
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Your Progress</span>
          </CardTitle>
          <CardDescription>
            Track your learning across all prevention topics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Completion</span>
              <span className="font-medium">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Screenings</p>
              <p className="text-2xl font-bold">
                {progress.screeningsCompleted.length}/{screenings.length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Vaccines</p>
              <p className="text-2xl font-bold">
                {progress.vaccinesCompleted.length}/{vaccines.length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Counseling</p>
              <p className="text-2xl font-bold">
                {progress.counselingCompleted.length}/{counselingTopics.length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Prenatal</p>
              <p className="text-2xl font-bold">
                {progress.prenatalCompleted.length}/{prenatalGuidance.length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Card key={module.path} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Icon className={`h-6 w-6 ${module.color}`} />
                  <CardTitle>{module.title}</CardTitle>
                </div>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link to={module.path}>
                  <Button className="w-full">Explore</Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Key Features */}
      <Card>
        <CardHeader>
          <CardTitle>Why Prevention Pro?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Evidence-based content aligned with USPSTF, ACIP, and ACOG guidelines</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Interactive learning with case scenarios and assessments</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Mobile-first design for learning on the go</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Offline capability for access anywhere</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Progress tracking to monitor your learning journey</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
