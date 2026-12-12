import { useState } from 'react';
import { Segmented, Slider, Verdict } from '@/components/ui/Controls';
import { Frame } from './Frame';

const TESTS = [
  { name: 'FIT', every: 1, note: 'Yearly stool test at home. Positive → colonoscopy.' },
  { name: 'Stool DNA-FIT', every: 3, note: 'Every 1–3 years. Positive → colonoscopy.' },
  { name: 'CT colonography', every: 5, note: 'Every 5 years. Needs bowel prep; findings → colonoscopy.' },
  { name: 'Sigmoidoscopy', every: 5, note: 'Every 5 years, or every 10 with yearly FIT.' },
  { name: 'Colonoscopy', every: 10, note: 'Every 10 years. Diagnoses and treats in one step.' },
];

/** Testing intervals on a 45–75 line, plus the family-history start age. */
export function CrcTool() {
  const [fam, setFam] = useState<'none' | 'old' | 'young' | 'two'>('none');
  const [relAge, setRelAge] = useState(52);
  const x = (a: number) => ((a - 40) / 36) * 100;
  const famStart = fam === 'young' || fam === 'two' ? Math.min(40, relAge - 10) : fam === 'old' ? 40 : 45;
  return (
    <Frame id="crc" title="Colorectal screening: tests and start age" sub="Each dot is a test over a lifetime of average-risk screening, 45 to 75." src={['uspstf-crc', 'usmstf']}>
      <div className="space-y-2">
        {TESTS.map((t) => {
          const dots: number[] = [];
          for (let a = 45; a <= 75; a += t.every) dots.push(a);
          return (
            <div key={t.name} className="grid grid-cols-[110px_1fr] items-center gap-2 text-sm">
              <div className="font-medium">{t.name}</div>
              <div className="relative h-6 rounded bg-muted" title={t.note}>
                {dots.map((a) => <span key={a} className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500" style={{ left: `${x(a)}%` }} />)}
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{dots.length} tests</span>
              </div>
            </div>
          );
        })}
        <div className="grid grid-cols-[110px_1fr] text-[10px] text-muted-foreground"><span /><div className="flex justify-between"><span>40</span><span>50</span><span>60</span><span>70</span><span>76</span></div></div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          <Segmented label="Family history (parent, sibling or child)" value={fam} onChange={setFam} options={[{ v: 'none', l: 'None' }, { v: 'old', l: '1 dx at ≥60' }, { v: 'young', l: '1 dx <60' }, { v: 'two', l: '2 relatives' }]} />
          {(fam === 'young' || fam === 'two') && <Slider label="Youngest relative’s age at diagnosis" value={relAge} min={30} max={75} onChange={setRelAge} />}
        </div>
        <Verdict tone={fam === 'none' ? 'info' : 'warn'} title={`Start at ${famStart}`}>
          {fam === 'none' && 'Average risk: any test from 45 (B 45–49, A 50–75), selective 76–85 (C).'}
          {fam === 'old' && 'One relative diagnosed at 60 or older: average-risk options, starting at 40 (USMSTF).'}
          {(fam === 'young' || fam === 'two') && `Colonoscopy every 5 years from 40 or 10 years before the youngest diagnosis (${relAge - 10}), whichever is earlier (USMSTF). Includes advanced adenoma in a relative.`}
        </Verdict>
      </div>
    </Frame>
  );
}
