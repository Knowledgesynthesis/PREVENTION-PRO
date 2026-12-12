import { useEffect, useMemo, useState } from 'react';
import { RECS, DOMAINS, GRADE_INFO } from '@/content/recs';
import type { Domain, Rec } from '@/content/types';
import { useProgress } from '@/store/progress';
import { Segmented, Slider } from '@/components/ui/Controls';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { GradeBadge } from '@/components/ui/GradeBadge';
import { cn } from '@/lib/utils';

const MAX = 90;
const x = (a: number) => (a / (MAX + 1)) * 100;
const TICKS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90];

export default function LifespanMap() {
  const visit = useProgress((s) => s.visit);
  const use = useProgress((s) => s.use);
  useEffect(() => visit('map'), [visit]);
  const [age, setAge] = useState(50);
  const [sex, setSex] = useState<'all' | 'F' | 'M'>('all');
  const [dom, setDom] = useState<'all' | Domain>('all');
  const [open, setOpen] = useState<string | null>('crc');

  const rows = useMemo(() => RECS.filter((r) => r.bands?.length && (sex === 'all' || !r.sex || r.sex === sex) && (dom === 'all' || r.domain === dom) && r.domain !== 'pregnancy'), [sex, dom]);
  const now = rows.flatMap((r) => (r.bands ?? []).filter((b) => age >= b.from && age <= b.to).map((b) => ({ r, b })));
  const sel = RECS.find((r) => r.id === open);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Lifespan map</h1>
        <p className="text-muted-foreground">Every screening and preventive rule on one age line. Colors are grades. Drag the age to see what applies.</p>
      </div>
      <Card className="space-y-3 p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <Slider label="Age" value={age} min={0} max={MAX} onChange={(v) => { setAge(v); use('map'); }} />
          <Segmented value={sex} onChange={setSex} options={[{ v: 'all', l: 'Everyone' }, { v: 'F', l: 'Female' }, { v: 'M', l: 'Male' }]} />
        </div>
        <div className="flex flex-wrap gap-1">
          <Chip on={dom === 'all'} onClick={() => setDom('all')} label="All" />
          {DOMAINS.filter((d) => d.id !== 'pregnancy').map((d) => <Chip key={d.id} on={dom === d.id} onClick={() => setDom(d.id)} label={d.name} hue={d.hue} />)}
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          {(['A', 'B', 'C', 'D', 'I', 'Rec'] as const).map((g) => <span key={g} className="flex items-center gap-1"><GradeBadge grade={g} /> {g === 'Rec' ? 'Other guideline' : GRADE_INFO[g].action.replace(/\.$/, '')}</span>)}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card className="overflow-x-auto p-3">
          <div className="min-w-[560px]">
            <div className="relative ml-[150px] h-5 text-[10px] text-muted-foreground">
              {TICKS.map((t) => <span key={t} className="absolute -translate-x-1/2" style={{ left: `${x(t)}%` }}>{t}</span>)}
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute bottom-0 top-0 z-10 ml-[150px] w-[calc(100%-150px)]">
                <div className="absolute bottom-0 top-0 w-0.5 bg-foreground/80" style={{ left: `${x(age) + 100 / (MAX + 1) / 2}%` }} />
              </div>
              {rows.map((r) => (
                <button key={r.id} type="button" onClick={() => setOpen(r.id)} className={cn('flex w-full items-center gap-2 rounded-lg py-1 text-left transition hover:bg-muted/60', open === r.id && 'bg-muted')}>
                  <span className="w-[142px] shrink-0 truncate pl-1 text-xs font-medium">{r.name}{r.sex && <span className="text-muted-foreground"> · {r.sex === 'F' ? '♀' : '♂'}</span>}</span>
                  <span className="relative h-6 flex-1 rounded bg-muted/50">
                    {TICKS.slice(1).map((t) => <span key={t} className="absolute inset-y-0 w-px bg-border" style={{ left: `${x(t)}%` }} />)}
                    {r.bands!.map((b, i) => {
                      const active = age >= b.from && age <= b.to;
                      return (
                        <span key={i} title={`${b.from}–${b.to}: ${b.label}${b.only ? ` (${b.only})` : ''}`}
                          className={cn('absolute inset-y-0.5 flex items-center overflow-hidden whitespace-nowrap rounded px-1 text-[10px] font-semibold text-white transition', active ? 'ring-2 ring-foreground' : 'opacity-75')}
                          style={{ left: `${x(b.from)}%`, width: `${Math.max(x(b.to + 1) - x(b.from), 1.2)}%`, background: `hsl(${GRADE_INFO[b.grade].color})`, backgroundImage: b.only ? 'repeating-linear-gradient(45deg, transparent 0 6px, rgba(255,255,255,.18) 6px 9px)' : undefined }}>
                          {b.label}
                        </span>
                      );
                    })}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2 pl-1 text-xs text-muted-foreground">Striped bars apply only to a subgroup (for example, by smoking history). Pregnancy items are on the Pregnancy page.</p>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-4">
            <h2 className="font-semibold">At age {age}{sex !== 'all' ? (sex === 'F' ? ', female' : ', male') : ''}</h2>
            {!now.length ? <p className="mt-1 text-sm text-muted-foreground">Nothing on the map at this age.</p> : (
              <ul className="mt-2 space-y-1.5">
                {now.map(({ r, b }) => (
                  <li key={r.id + b.from} className="flex items-start gap-2 text-sm">
                    <GradeBadge grade={b.grade} />
                    <button type="button" className="text-left hover:underline" onClick={() => setOpen(r.id)}>{r.name}: {b.label}{b.only && <span className="text-muted-foreground"> ({b.only})</span>}</button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {sel && <Detail r={sel} />}
        </div>
      </div>
    </div>
  );
}

function Detail({ r }: { r: Rec }) {
  return (
    <Card className="p-4 fade-in" key={r.id}>
      <div className="flex items-center gap-2"><GradeBadge grade={r.grade} size="lg" /><div><div className="font-semibold">{r.name}</div><div className="text-xs text-muted-foreground">{r.org} {r.year}</div></div></div>
      <div className="mt-2 text-sm"><b>Who:</b> {r.who}</div>
      <div className="text-sm"><b>What:</b> {r.what}</div>
      {r.status && <div className="mt-2 rounded-lg bg-sky-500/10 p-2 text-xs">{r.status}</div>}
      {r.traps && <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">{r.traps.map((t) => <li key={t}>{t}</li>)}</ul>}
      <Cite ids={r.src} className="mt-2" />
    </Card>
  );
}

function Chip({ on, onClick, label, hue }: { on: boolean; onClick: () => void; label: string; hue?: number }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn('rounded-full border px-3 py-1 text-xs transition', on ? 'font-semibold text-white' : 'hover:bg-muted')} style={on ? { background: hue !== undefined ? `hsl(${hue} 65% 45%)` : 'hsl(var(--primary))', borderColor: 'transparent' } : undefined}>
      {label}
    </button>
  );
}
