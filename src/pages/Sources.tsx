import { SOURCES } from '@/content/sources';
import { useProgress } from '@/store/progress';
import { Button } from '@/components/ui/Button';

const NOT_CONFIRMED = [
  'AAP 2026 schedule: AAP’s own release confirms it is largely unchanged from August 2025, with flu for all from 6 months and the hepatitis B birth dose. Item details (COVID-19 for all at 6–23 months, HPV from 9–12) were read in AAFP and AAP news copies, not the schedule itself.',
  'USPSTF: final votes taken in November 2026 (cervical screening, perinatal depression, alcohol) are not yet published. The app shows the statements in force.',
  'The 2026 ACC/AHA lipid and 2025 AHA/ACC blood pressure guidelines could not be opened in full. Statin groups, intensities, calcium scoring and the 7.5% PREVENT threshold for stage 1 treatment were read in ACC, AHA, AFP and pharmacy summaries.',
  'Rubella: when to test for immunity in pregnancy was not found in the CDC text; postpartum MMR for non-immune patients is confirmed.',
  'Children: bilirubin thresholds, iron from 4 months and the exact visit columns on the AAP periodicity chart were not re-read.',
];

export default function Sources() {
  const reset = useProgress((s) => s.reset);
  const sorted = [...SOURCES].sort((a, b) => b.year - a.year);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Sources and how they were checked</h1>
        <p className="mt-1 text-muted-foreground">Grades, ages and intervals were checked against the USPSTF statements, the CDC schedules in effect, ACOG, AAP/Bright Futures, ADA and ACC/AHA texts, and drug doses against FDA labels, in December 2026. Every card links to its source; an asterisk marks a source read only in summary.</p>
      </div>
      <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-4">
        <h2 className="font-semibold">Read only in summary or not confirmed</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{NOT_CONFIRMED.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section>
        <h2 className="mb-2 font-semibold">{SOURCES.length} sources</h2>
        <ul className="divide-y rounded-2xl border">
          {sorted.map((s) => (
            <li key={s.id} className="flex items-start gap-3 p-3 text-sm">
              <span className="w-12 shrink-0 font-semibold tabular-nums text-muted-foreground">{s.year}</span>
              <span className="flex-1">
                <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">{s.label}</a>
                {s.note && <span className="block text-xs text-muted-foreground">{s.note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border p-4 text-sm">
        <h2 className="font-semibold">Your progress</h2>
        <p className="mt-1 text-muted-foreground">Saved in this browser only. Works offline after the first visit.</p>
        <Button variant="outline" className="mt-3" onClick={() => { if (confirm('Clear all progress and the planner profile?')) reset(); }}>Reset progress</Button>
      </section>
    </div>
  );
}
