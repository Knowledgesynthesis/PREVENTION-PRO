import { useState } from 'react';
import { Slider, Segmented, Verdict } from '@/components/ui/Controls';
import { lungEligible, packYears } from '@/lib/engine';
import { Frame } from './Frame';

/** Pack-years calculator with an eligibility window drawn on an age line. */
export function LungTool() {
  const [age, setAge] = useState(58);
  const [cpd, setCpd] = useState(20);
  const [yrs, setYrs] = useState(25);
  const [smoke, setSmoke] = useState<'current' | 'former'>('former');
  const [quit, setQuit] = useState(8);
  const py = packYears(cpd, yrs);
  const r = lungEligible(age, py, smoke, smoke === 'former' ? quit : 0);
  // window of eligible ages on a 40–90 line
  const endBy15 = smoke === 'former' ? age + (15 - quit) : 80;
  const start = 50, end = Math.min(80, endBy15);
  const x = (a: number) => ((a - 40) / 50) * 100;
  return (
    <Frame id="lung" title="Lung CT eligibility" sub="Pack-years = packs per day × years smoked. One pack is 20 cigarettes." src={['uspstf-lung']}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <Slider label="Age" value={age} min={40} max={90} onChange={setAge} />
          <Slider label="Cigarettes per day" value={cpd} min={1} max={60} onChange={setCpd} hint={`${(cpd / 20).toFixed(2)} packs a day`} />
          <Slider label="Years smoked" value={yrs} min={1} max={60} onChange={setYrs} />
          <Segmented value={smoke} onChange={setSmoke} options={[{ v: 'current', l: 'Smokes now' }, { v: 'former', l: 'Quit' }]} />
          {smoke === 'former' && <Slider label="Years since quitting" value={quit} min={0} max={40} onChange={setQuit} />}
        </div>
        <div className="space-y-3">
          <div className="text-center"><span className="text-4xl font-bold tabular-nums">{py}</span> <span className="text-muted-foreground">pack-years</span></div>
          <Verdict tone={r.ok ? 'ok' : 'info'} title={r.ok ? 'Yearly low-dose CT' : 'Not eligible now'}>{r.why}</Verdict>
          <div>
            <div className="relative h-8 rounded-lg bg-muted">
              {py >= 20 && end >= start && (
                <div className="absolute inset-y-1 rounded bg-emerald-500/70" style={{ left: `${x(start)}%`, width: `${x(end) - x(start)}%` }} />
              )}
              <div className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: `${x(Math.min(age, 90))}%` }} aria-hidden />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>40</span><span>50</span><span>60</span><span>70</span><span>80</span><span>90</span></div>
            <p className="mt-1 text-xs text-muted-foreground">Green: ages when screening applies (50–80, and until 15 years after quitting). Black line: now.</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}
