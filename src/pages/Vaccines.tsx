import { useEffect, useState } from 'react';
import { ADULT_COLS, ADULT_ROWS, CHILD_COLS, CHILD_ROWS, POLICY } from '@/content/vaccines';
import type { View } from '@/content/vaccines';
import { QUESTIONS } from '@/content/questions';
import { useProgress } from '@/store/progress';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { Segmented } from '@/components/ui/Controls';
import { KindLegend, VaccineGrid } from '@/components/visual/VaccineGrid';
import { HpvLab, RotaLab, RsvLab } from '@/components/tools/VaxLab';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { cn } from '@/lib/utils';

const VIEWS: { v: View; l: string }[] = [
  { v: 'cdc', l: 'CDC (in force)' },
  { v: 'aap', l: 'AAP 2026' },
  { v: 'stayed', l: 'Jan 2026 (stayed)' },
];
const VIEW_NOTE: Record<View, string> = {
  cdc: 'The July 2025 CDC schedule. A federal court stayed the January 2026 changes on March 16, 2026, so this is the schedule in effect.',
  aap: 'AAP 2026, endorsed by AAFP and others. It matches CDC except where marked Δ.',
  stayed: 'The January 2026 CDC schedule, issued without an ACIP vote and now stayed. Shown so you can recognize it, not to follow.',
};
const STATUS_CLS = { 'in force': 'bg-emerald-500', stayed: 'bg-rose-500', context: 'bg-slate-400' };

export default function Vaccines() {
  const visit = useProgress((s) => s.visit);
  const use = useProgress((s) => s.use);
  const view = useProgress((s) => s.view);
  const setView = useProgress((s) => s.setView);
  useEffect(() => visit('vaccines'), [visit]);
  const [open, setOpen] = useState<string | null>('hepb');
  const [aOpen, setAOpen] = useState<string | null>('a-pcv');
  const row = CHILD_ROWS.find((r) => r.id === open);
  const arow = ADULT_ROWS.find((r) => r.id === aOpen);
  const diffs = CHILD_ROWS.filter((r) => (view === 'aap' && r.aap) || (view === 'stayed' && r.stayed));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Vaccines</h1>
        <p className="text-muted-foreground">The schedule as a picture. Switch views to see exactly where the schedules part ways. Tap any row for the rule.</p>
      </div>

      <Card className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Birth to 18 years</h2>
          <Segmented value={view} onChange={(v) => { setView(v); use('vaxview'); }} options={VIEWS} />
        </div>
        <p className={cn('rounded-lg px-3 py-2 text-sm', view === 'stayed' ? 'bg-rose-500/10 text-rose-900 dark:text-rose-200' : 'bg-muted')}>{VIEW_NOTE[view]}</p>
        <VaccineGrid cols={CHILD_COLS} rows={CHILD_ROWS} view={view} open={open} onOpen={setOpen} />
        <KindLegend />
        {row && (
          <div className="rounded-xl border p-3 fade-in">
            <div className="font-semibold">{row.name}</div>
            <p className="mt-1 text-sm">{row.rule}</p>
            {row.diff && <p className="mt-2 rounded-lg bg-amber-500/15 px-2 py-1 text-sm text-amber-900 dark:text-amber-200"><b>Where views differ: </b>{row.diff}</p>}
            <Cite ids={row.src} className="mt-2" />
          </div>
        )}
        {view !== 'cdc' && diffs.length > 0 && (
          <div className="text-sm">
            <div className="mb-1 font-medium">{diffs.length} rows differ from CDC in this view</div>
            <div className="flex flex-wrap gap-1">{diffs.map((r) => <button key={r.id} type="button" onClick={() => setOpen(r.id)} className="rounded-full bg-amber-400/30 px-2 py-0.5 text-xs font-medium">{r.name}</button>)}</div>
          </div>
        )}
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Rules that trip people up</h2>
        <div className="grid gap-3 lg:grid-cols-2"><HpvLab /><RotaLab /></div>
        <RsvLab />
      </section>

      <Card className="space-y-3 p-4">
        <h2 className="text-lg font-semibold">Adults</h2>
        <VaccineGrid cols={ADULT_COLS} rows={ADULT_ROWS} view="cdc" open={aOpen} onOpen={setAOpen} labelW={150} />
        {arow && (
          <div className="rounded-xl border p-3 fade-in">
            <div className="font-semibold">{arow.name}</div>
            <p className="mt-1 text-sm">{arow.rule}</p>
            <Cite ids={arow.src} className="mt-2" />
          </div>
        )}
      </Card>

      <Card className="p-4">
        <h2 className="mb-1 text-lg font-semibold">How we got here</h2>
        <p className="mb-3 text-sm text-muted-foreground">Red items were stayed by the court. Green is in force.</p>
        <ol className="relative space-y-3 border-l pl-5">
          {POLICY.map((e, i) => (
            <li key={i} className="relative">
              <span className={cn('absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ring-4 ring-card', STATUS_CLS[e.status])} />
              <div className="text-xs font-semibold text-muted-foreground">{e.date}{e.status !== 'context' && <span className="ml-2 uppercase">{e.status}</span>}</div>
              <div className={cn('text-sm', e.status === 'stayed' && 'text-muted-foreground line-through decoration-rose-500/60')}>{e.text}</div>
            </li>
          ))}
        </ol>
        <Cite ids={['court-stay', 'cdc-jan2026', 'crs-schedule', 'aap-2026', 'aafp-schedule', 'coverage']} className="mt-3" />
      </Card>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Check yourself</h2>
        <QuizRunner questions={QUESTIONS.filter((q) => q.topic === 'vaccines')} />
      </section>
    </div>
  );
}
