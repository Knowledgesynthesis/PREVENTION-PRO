import { useEffect, useState } from 'react';
import { PREG, PREG_KIND, PREG_PHASES } from '@/content/pregnancy';
import type { PregKind } from '@/content/pregnancy';
import { QUESTIONS } from '@/content/questions';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { Slider } from '@/components/ui/Controls';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { cn } from '@/lib/utils';

const MIN = -12;
const MAX = 52;
const SPAN = MAX - MIN + 1;
const x = (w: number) => ((w - MIN) / SPAN) * 100;
const wkLabel = (w: number) => (w < 0 ? `${-w} wk before conception` : w < 40 ? `Week ${w}` : w === 40 ? 'Birth' : `${w - 40} wk after birth`);

export default function Pregnancy() {
  const visit = useProgress((s) => s.visit);
  const use = useProgress((s) => s.use);
  useEffect(() => visit('pregnancy'), [visit]);
  const [wk, setWk] = useState(28);
  const [kind, setKind] = useState<'all' | PregKind>('all');
  const [open, setOpen] = useState<string | null>(null);
  const items = [...PREG].filter((p) => kind === 'all' || p.kind === kind).sort((a, b) => a.from - b.from || a.to - b.to);
  const now = items.filter((p) => wk >= p.from && wk <= p.to);
  const sel = PREG.find((p) => p.id === open);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Pregnancy</h1>
        <p className="text-muted-foreground">Everything preventive from planning to a year after birth, on one timeline. Drag the week to see what is due.</p>
      </div>

      <Card className="space-y-3 p-4">
        <Slider label={wkLabel(wk)} value={wk} min={MIN} max={MAX} onChange={(v) => { setWk(v); use('pregweek'); }} />
        <div className="flex flex-wrap gap-1">
          <Chip on={kind === 'all'} onClick={() => setKind('all')} label="All" />
          {(Object.keys(PREG_KIND) as PregKind[]).map((k) => <Chip key={k} on={kind === k} onClick={() => setKind(k)} label={PREG_KIND[k].label} hue={PREG_KIND[k].hue} />)}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <Card className="overflow-x-auto p-3">
          <div className="min-w-[620px]">
            <div className="ml-[150px] flex h-6 text-[10px] font-semibold text-muted-foreground">
              {PREG_PHASES.map((ph, i) => (
                <div key={ph.name} className={cn('flex items-center justify-center border-l px-1 text-center leading-tight', i % 2 ? 'bg-muted/40' : '')} style={{ width: `${((ph.to - ph.from + 1) / SPAN) * 100}%` }}>{ph.name}</div>
              ))}
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute bottom-0 top-0 z-10 ml-[150px] w-[calc(100%-150px)]">
                <div className="absolute bottom-0 top-0 w-0.5 bg-foreground/80" style={{ left: `${x(wk) + 100 / SPAN / 2}%` }} />
              </div>
              {items.map((p) => {
                const hue = PREG_KIND[p.kind].hue;
                const active = wk >= p.from && wk <= p.to;
                return (
                  <button key={p.id} type="button" onClick={() => setOpen(p.id)} className={cn('flex w-full items-center gap-2 rounded-lg py-1 text-left transition hover:bg-muted/60', open === p.id && 'bg-muted')}>
                    <span className={cn('w-[142px] shrink-0 truncate pl-1 text-xs', active ? 'font-semibold' : 'text-muted-foreground')}>{p.title}{p.unconfirmed && <span className="text-amber-500"> *</span>}</span>
                    <span className="relative h-5 flex-1">
                      {PREG_PHASES.map((ph) => <span key={ph.name} className="absolute bottom-0 top-0 border-l border-border/60" style={{ left: `${x(ph.from)}%` }} />)}
                      <span className="absolute inset-y-0.5 rounded" style={{ left: `${x(p.from)}%`, width: `${Math.max(((p.to - p.from + 1) / SPAN) * 100, 1.6)}%`, background: `hsl(${hue} 70% 50% / ${active ? 1 : 0.45})` }} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          {sel ? (
            <Card className="p-4 fade-in">
              <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: `hsl(${PREG_KIND[sel.kind].hue} 70% 40%)` }}>{PREG_KIND[sel.kind].label} · {wkLabel(sel.from)}{sel.to !== sel.from ? ` to ${wkLabel(sel.to).toLowerCase()}` : ''}</div>
              <div className="text-lg font-semibold">{sel.title}</div>
              <p className="mt-1 text-sm">{sel.detail}</p>
              {sel.note && <p className="mt-2 rounded-lg bg-amber-500/15 px-2 py-1 text-sm text-amber-900 dark:text-amber-200">{sel.note}</p>}
              {sel.unconfirmed && <p className="mt-2 text-xs text-amber-600">* Standard practice, not re-read in a primary source this cycle.</p>}
              <Cite ids={sel.src} className="mt-2" />
            </Card>
          ) : <Card className="p-4 text-sm text-muted-foreground">Tap a bar for the rule and its numbers.</Card>}
          <Card className="p-4">
            <div className="mb-2 font-semibold">{wkLabel(wk)}: {now.length} item{now.length === 1 ? '' : 's'}</div>
            <ul className="space-y-1">
              {now.map((p) => (
                <li key={p.id}><button type="button" onClick={() => setOpen(p.id)} className="flex items-center gap-2 text-left text-sm hover:underline"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: `hsl(${PREG_KIND[p.kind].hue} 70% 50%)` }} />{p.title}</button></li>
              ))}
              {now.length === 0 && <li className="text-sm text-muted-foreground">Nothing scheduled this week.</li>}
            </ul>
          </Card>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Check yourself</h2>
        <QuizRunner questions={QUESTIONS.filter((q) => q.topic === 'pregnancy')} />
      </section>
    </div>
  );
}

function Chip({ on, onClick, label, hue }: { on: boolean; onClick: () => void; label: string; hue?: number }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn('rounded-full border px-3 py-1 text-xs font-medium transition', on ? 'border-transparent text-white' : 'hover:bg-muted')} style={on ? { background: hue === undefined ? 'hsl(var(--primary))' : `hsl(${hue} 65% 45%)` } : undefined}>
      {label}
    </button>
  );
}
