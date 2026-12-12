import { useState } from 'react';
import { Segmented, Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { auditPositive } from '@/lib/engine';
import { cn } from '@/lib/utils';
import { Frame } from './Frame';

const AQ = [
  { q: 'How often do you have a drink containing alcohol?', a: ['Never', 'Monthly or less', '2–4 times a month', '2–3 times a week', '4 or more times a week'] },
  { q: 'How many standard drinks on a typical drinking day?', a: ['1 or 2', '3 or 4', '5 or 6', '7 to 9', '10 or more'] },
  { q: 'How often do you have 6 or more drinks on one occasion?', a: ['Never', 'Less than monthly', 'Monthly', 'Weekly', 'Daily or almost daily'] },
];

export function AuditTool() {
  const [ans, setAns] = useState([1, 0, 0]);
  const [sex, setSex] = useState<'F' | 'M'>('F');
  const score = ans.reduce((a, b) => a + b, 0);
  const pos = auditPositive(score, sex);
  return (
    <Frame id="auditc" title="AUDIT-C" sub="Three questions, 0–4 points each. Positive: ≥3 for women, ≥4 for men. A standard drink is 14 g of alcohol." src={['auditc', 'uspstf-alcohol', 'niaaa-defs']}>
      <Segmented value={sex} onChange={setSex} options={[{ v: 'F', l: 'Woman' }, { v: 'M', l: 'Man' }]} />
      <div className="mt-3 space-y-3">
        {AQ.map((x, i) => (
          <fieldset key={i}>
            <legend className="text-sm font-medium">{i + 1}. {x.q}</legend>
            <div className="mt-1 flex flex-wrap gap-1">
              {x.a.map((t, j) => (
                <button key={t} type="button" onClick={() => setAns(ans.map((v, k) => (k === i ? j : v)))} aria-pressed={ans[i] === j}
                  className={cn('rounded-lg border px-2 py-1 text-xs', ans[i] === j ? 'border-primary bg-primary/15 font-semibold' : 'hover:bg-muted')}>
                  {t} <span className="text-muted-foreground">({j})</span>
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="text-4xl font-bold tabular-nums">{score}<span className="text-base text-muted-foreground">/12</span></div>
        <div className="flex-1">
          <Verdict tone={pos ? 'warn' : 'ok'} title={pos ? 'Positive: unhealthy use likely' : 'Negative'}>
            {pos ? 'Brief counseling now; assess for alcohol use disorder. Heavy drinking: 8+ drinks a week or 4+ in a day (women); 15+ a week or 5+ in a day (men).' : 'Rescreen periodically. Pregnancy: advise no alcohol.'}
          </Verdict>
        </div>
      </div>
    </Frame>
  );
}

/** Varenicline titration, NRT doses and bupropion safety check. */
export function TobaccoTool() {
  const [cpd, setCpd] = useState(20);
  const [early, setEarly] = useState(true);
  const [crcl, setCrcl] = useState(false);
  const [seiz, setSeiz] = useState(false);
  const [ed, setEd] = useState(false);
  const [maoi, setMaoi] = useState(false);
  const patch = cpd > 10 ? '21 mg for 6 weeks → 14 mg for 2 weeks → 7 mg for 2 weeks' : '14 mg for 6 weeks → 7 mg for 2 weeks';
  const shortForm = early ? '4 mg' : '2 mg';
  const bupOk = !seiz && !ed && !maoi;
  return (
    <Frame id="tobacco" title="Build a quit plan" sub="Varenicline first (ATS 2020). Combination NRT is the other first-line option (ACC 2018)." src={['lbl-varenicline', 'lbl-patch', 'lbl-gum', 'lbl-lozenge', 'lbl-bupropion', 'ats-tob', 'acc-tob']}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <Slider label="Cigarettes per day" value={cpd} min={1} max={40} onChange={setCpd} />
          <Toggle label="First cigarette within 30 minutes of waking" on={early} onChange={setEarly} />
          <Toggle label="CrCl below 30 mL/min" on={crcl} onChange={setCrcl} />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Toggle label="Seizures" on={seiz} onChange={setSeiz} />
            <Toggle label="Bulimia or anorexia" on={ed} onChange={setEd} />
            <Toggle label="MAOI ≤14 days" on={maoi} onChange={setMaoi} />
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border p-3">
            <div className="font-semibold">1. Varenicline</div>
            <div className="mt-2 grid grid-cols-3 gap-1 text-center text-xs">
              <div className="rounded-lg bg-violet-500/20 p-1.5"><b>Days 1–3</b><br />0.5 mg daily</div>
              <div className="rounded-lg bg-violet-500/35 p-1.5"><b>Days 4–7</b><br />0.5 mg twice</div>
              <div className="rounded-lg bg-violet-500/60 p-1.5 text-white"><b>Day 8+</b><br />{crcl ? '0.5 mg twice (max)' : '1 mg twice'}</div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Quit on day 8 (or set a date within 5 weeks). 12 weeks, plus 12 more if quit. ATS favors starting even before the patient is ready, and treating beyond 12 weeks.</p>
          </div>
          <div className="rounded-xl border p-3">
            <div className="font-semibold">2. Combination NRT</div>
            <p className="mt-1 text-sm">Patch: {patch}. Plus gum or lozenge {shortForm} for cravings.</p>
          </div>
          <Verdict tone={bupOk ? 'info' : 'stop'} title={bupOk ? '3. Bupropion SR is an option' : '3. Bupropion SR: contraindicated'}>
            {bupOk ? '150 mg daily for 3 days, then 150 mg twice daily; start 1 week before the quit day; 7–12 weeks.' : 'Seizure disorder, eating disorder or recent MAOI rules it out.'}
          </Verdict>
        </div>
      </div>
    </Frame>
  );
}
