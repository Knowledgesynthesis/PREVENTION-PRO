import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CASES } from '@/content/cases';
import { AREAS } from '@/content/topics';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { TopicIcon } from '@/components/ui/TopicIcon';

export default function Cases() {
  const done = useProgress((s) => s.cases);
  return (
    <div>
      <h1 className="text-2xl font-bold">Cases</h1>
      <p className="mb-4 text-muted-foreground">Real visits, one decision at a time. A wrong choice explains itself and you try again.</p>
      <div className="grid gap-3 md:grid-cols-2">
        {CASES.map((c) => {
          const t = AREAS[c.topic];
          return (
            <Link key={c.id} to={`/cases/${c.id}`}>
              <Card className="flex h-full gap-3 p-4 transition hover:shadow-md" style={{ borderLeft: `4px solid hsl(${t.hue} 70% 50%)` }}>
                <TopicIcon name={t.icon} className="mt-1 h-5 w-5 shrink-0" style={{ color: `hsl(${t.hue} 70% 45%)` }} />
                <div className="flex-1">
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.name} · {c.steps.length} steps</div>
                  <div className="font-semibold">{c.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{c.patient}</div>
                </div>
                {done[c.id] && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-label="Solved" />}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
