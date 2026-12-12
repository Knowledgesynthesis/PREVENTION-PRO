import { useEffect, useState } from 'react';
import { ClipboardCheck, MessageCircle, Syringe } from 'lucide-react';
import { VISITS } from '@/content/wellchild';
import { QUESTIONS } from '@/content/questions';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { cn } from '@/lib/utils';

export default function WellChild() {
  const visit = useProgress((s) => s.visit);
  const use = useProgress((s) => s.use);
  useEffect(() => visit('well-child'), [visit]);
  const [id, setId] = useState('newborn');
  const v = VISITS.find((x) => x.id === id) ?? VISITS[0];
  const i = VISITS.indexOf(v);
  const pick = (k: string) => { setId(k); use('visits'); };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Well-child care</h1>
        <p className="text-muted-foreground">Every Bright Futures visit from birth to 21: what to screen, which vaccines, and the guidance that matters at that age.</p>
      </div>

      <Card className="p-3">
        <div className="flex gap-1 overflow-x-auto pb-1">
          {VISITS.map((x, n) => (
            <button key={x.id} type="button" onClick={() => pick(x.id)} aria-pressed={x.id === id}
              className={cn('flex shrink-0 flex-col items-center rounded-xl px-2.5 py-1.5 text-xs font-medium transition', x.id === id ? 'bg-primary text-primary-foreground' : n < i ? 'bg-primary/15' : 'hover:bg-muted')}>
              <span className="whitespace-nowrap">{x.label}</span>
              <span className={cn('mt-1 flex gap-0.5', x.vaccines.length ? '' : 'invisible')}>{x.vaccines.slice(0, 3).map((_, k) => <span key={k} className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />)}</span>
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-3 fade-in" key={v.id}>
        <Block icon={<ClipboardCheck className="h-4 w-4" />} title="Screen" hue={200} items={v.screen} />
        <Block icon={<Syringe className="h-4 w-4" />} title="Vaccines (CDC in force)" hue={150} items={v.vaccines.length ? v.vaccines : ['None routinely due; catch up anything missed']} />
        <Block icon={<MessageCircle className="h-4 w-4" />} title="Guidance" hue={40} items={v.guidance} />
      </div>
      <div className="flex items-center justify-between">
        <Cite ids={v.src} />
        <div className="flex gap-2">
          <button type="button" disabled={i === 0} onClick={() => pick(VISITS[i - 1].id)} className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40">Previous</button>
          <button type="button" disabled={i === VISITS.length - 1} onClick={() => pick(VISITS[i + 1].id)} className="rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-40">Next visit</button>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Check yourself</h2>
        <QuizRunner questions={QUESTIONS.filter((q) => q.topic === 'child')} />
      </section>
    </div>
  );
}

function Block({ icon, title, hue, items }: { icon: React.ReactNode; title: string; hue: number; items: string[] }) {
  return (
    <Card className="p-4" style={{ borderTop: `4px solid hsl(${hue} 70% 50%)` }}>
      <div className="mb-2 flex items-center gap-2 font-semibold" style={{ color: `hsl(${hue} 70% 38%)` }}>{icon}{title}</div>
      <ul className="space-y-2 text-sm">{items.map((t) => <li key={t} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: `hsl(${hue} 70% 50%)` }} />{t}</li>)}</ul>
    </Card>
  );
}
