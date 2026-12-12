import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { TOPIC, TOPICS } from '@/content/topics';
import { RECS } from '@/content/recs';
import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';
import { TOOLS } from '@/components/tools';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { RecCard } from '@/components/ui/RecCard';
import { TopicIcon } from '@/components/ui/TopicIcon';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import NotFound from './NotFound';

export default function LearnTopic() {
  const { id = '' } = useParams();
  const t = TOPIC[id];
  const visit = useProgress((s) => s.visit);
  useEffect(() => { if (t) visit(t.id); }, [t, visit]);
  if (!t) return <NotFound />;
  const recs = RECS.filter((r) => t.domains.includes(r.domain));
  const qs = QUESTIONS.filter((q) => q.topic === t.id);
  const cases = CASES.filter((c) => c.topic === t.id);
  const i = TOPICS.findIndex((x) => x.id === t.id);
  const next = TOPICS[i + 1];
  return (
    <div className="space-y-6">
      <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All topics</Link>
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `hsl(${t.hue} 70% 50% / .15)` }}>
          <TopicIcon name={t.icon} className="h-7 w-7" style={{ color: `hsl(${t.hue} 70% 42%)` }} />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{t.name}</h1>
          <p className="text-muted-foreground">{t.oneLiner}</p>
        </div>
      </div>

      <Card className="p-4">
        <h2 className="mb-2 flex items-center gap-2 font-semibold"><Lightbulb className="h-4 w-4 text-amber-500" /> The ideas to keep</h2>
        <ol className="space-y-2">
          {t.bigIdeas.map((b, n) => (
            <li key={b} className="flex gap-3 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: `hsl(${t.hue} 70% 45%)` }}>{n + 1}</span><span className="pt-0.5">{b}</span></li>
          ))}
        </ol>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Try it</h2>
        {t.tools.map((k) => <div key={k}>{TOOLS[k]?.()}</div>)}
      </section>

      {recs.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">The rules <span className="text-sm font-normal text-muted-foreground">({recs.length})</span></h2>
          <div className="grid gap-3 md:grid-cols-2">{recs.map((r) => <RecCard key={r.id} r={r} />)}</div>
        </section>
      )}

      {qs.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">Check yourself</h2>
          <QuizRunner key={t.id} questions={qs} />
        </section>
      )}

      {cases.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">Cases</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {cases.map((c) => (
              <Link key={c.id} to={`/cases/${c.id}`}><Card className="p-3 transition hover:shadow-md"><div className="font-medium">{c.title}</div><div className="text-sm text-muted-foreground">{c.patient}</div></Card></Link>
            ))}
          </div>
        </section>
      )}

      {next ? (
        <Link to={`/learn/${next.id}`} className="flex items-center justify-end gap-2 font-medium text-primary">Next: {next.name} <ArrowRight className="h-4 w-4" /></Link>
      ) : (
        <Link to="/vaccines" className="flex items-center justify-end gap-2 font-medium text-primary">Next: Vaccines <ArrowRight className="h-4 w-4" /></Link>
      )}
    </div>
  );
}
