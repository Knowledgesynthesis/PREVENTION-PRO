import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TOPICS, AREAS } from '@/content/topics';
import { useProgress } from '@/store/progress';
import { topicMastery } from '@/lib/mastery';
import { Card } from '@/components/ui/Card';
import { Ring } from '@/components/ui/Ring';
import { TopicIcon } from '@/components/ui/TopicIcon';

export default function Learn() {
  const p = useProgress();
  const extra = (['vaccines', 'pregnancy', 'child'] as const).map((id) => ({ id, ...AREAS[id], page: id === 'child' ? 'well-child' : id }));
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Learn</h1>
        <p className="text-muted-foreground">Each topic: the few ideas that matter, the rules with their grades and traps, tools to play with, then a check. Start with how screening works.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {TOPICS.map((t, i) => (
          <Link key={t.id} to={`/learn/${t.id}`}>
            <Card className="flex h-full items-center gap-4 p-4 transition hover:shadow-md" style={{ borderLeft: `4px solid hsl(${t.hue} 70% 50%)` }}>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: `hsl(${t.hue} 70% 50% / .15)` }}>
                <TopicIcon name={t.icon} className="h-6 w-6" style={{ color: `hsl(${t.hue} 70% 42%)` }} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-semibold text-muted-foreground">{i + 1}</div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.oneLiner}</div>
              </div>
              <Ring value={topicMastery(t.id, p)} color={`hsl(${t.hue} 70% 45%)`} />
            </Card>
          </Link>
        ))}
      </div>
      <div>
        <h2 className="mb-2 text-lg font-semibold">Timelines</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {extra.map((a) => (
            <Link key={a.id} to={a.to}>
              <Card className="flex h-full items-center gap-3 p-4 transition hover:shadow-md">
                <TopicIcon name={a.icon} className="h-6 w-6 shrink-0" style={{ color: `hsl(${a.hue} 70% 42%)` }} />
                <div className="flex-1 font-semibold">{a.name}</div>
                <Ring value={topicMastery(a.id, p, a.page)} size={36} color={`hsl(${a.hue} 70% 45%)`} />
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
