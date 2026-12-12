import { SOURCES } from '@/content/sources';
import { useProgress } from '@/store/progress';
import { Button } from '@/components/ui/Button';

const NOT_CONFIRMED = [
  'AAP pages could not be opened directly. AAP schedule details came through AAFP, CIDRAP and HealthyChildren copies.',
  'USPSTF: final votes taken in November 2026 (including cervical screening and perinatal depression) are not yet published. The app shows the statements in force.',
  'The 2026 ACC/AHA lipid guideline was read through the ACC release. Risk bands, Lp(a) and LDL goals are confirmed; the statin groups for LDL ≥190 mg/dL and diabetes are carried over from 2018.',
  'The 2025 AHA/ACC blood pressure guideline was read through the AHA release. Categories are confirmed; the PREVENT threshold for starting medicine in stage 1 is not shown.',
  'Timing of colonoscopy after a positive stool test: no guideline gives one number. Evidence supports not delaying beyond about 9–10 months.',
  'ACOG wording for folic acid 4 mg and for starting aspirin before 16 weeks was not re-read; the USPSTF and CDC versions are shown.',
  'Pregnancy anemia thresholds and iron advice were read through a 2024 guideline that cites ACOG; rubella immunity, urine culture and anatomy-scan timing are standard practice, not re-read.',
  'Children: newborn blood and hearing screens, bilirubin thresholds, iron from 4 months, hemoglobin at 12 months, and childhood vision and hearing ages were not re-read in full.',
  'Clesrovimab: recommended by the ACIP whose votes are stayed; CDC and AAP still list it. Its federal status may change with the appeal.',
  'Adult RSV risk conditions are listed in summary; see the CDC page for the full list.',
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
