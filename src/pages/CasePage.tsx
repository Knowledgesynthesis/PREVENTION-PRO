import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CASES } from '@/content/cases';
import { AREAS } from '@/content/topics';
import { CasePlayer } from '@/components/quiz/CasePlayer';
import { Card } from '@/components/ui/Card';
import NotFound from './NotFound';

export default function CasePage() {
  const { id = '' } = useParams();
  const c = CASES.find((x) => x.id === id);
  if (!c) return <NotFound />;
  const t = AREAS[c.topic];
  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/cases" className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Cases</Link>
      <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: `hsl(${t.hue} 70% 45%)` }}>{t.name}</div>
      <h1 className="text-2xl font-bold">{c.title}</h1>
      <p className="mb-4 mt-1 rounded-xl bg-muted/60 p-3 text-sm">{c.patient}</p>
      <Card className="p-4 sm:p-6"><CasePlayer key={c.id} c={c} /></Card>
      <Link to={t.to} className="mt-4 inline-block text-sm font-medium text-primary">Review {t.name} →</Link>
    </div>
  );
}
