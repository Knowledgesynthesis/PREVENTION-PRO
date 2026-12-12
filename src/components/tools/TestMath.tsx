import { useState } from 'react';
import { Slider, Segmented } from '@/components/ui/Controls';
import { testMath } from '@/lib/engine';
import { Frame, Stat } from './Frame';

const PRESETS = [
  { v: 'custom', l: 'Custom', prev: 1, sens: 90, spec: 90 },
  { v: 'mammo', l: 'Mammogram, 40s', prev: 0.3, sens: 87, spec: 89 },
  { v: 'fit', l: 'FIT for CRC', prev: 0.6, sens: 74, spec: 94 },
  { v: 'hiv', l: 'HIV Ag/Ab, low risk', prev: 0.1, sens: 99.8, spec: 99.7 },
] as const;

const COL = { tp: 'hsl(152 70% 40%)', fn: 'hsl(42 90% 50%)', fp: 'hsl(0 72% 55%)', tn: 'hsl(var(--muted-foreground) / 0.25)' };

/** 1,000 people as dots: who tests positive and who is really sick. */
export function TestMathTool() {
  const [preset, setPreset] = useState<string>('custom');
  const [prev, setPrev] = useState(1);
  const [sens, setSens] = useState(90);
  const [spec, setSpec] = useState(90);
  const m = testMath(prev / 100, sens / 100, spec / 100, 1000);
  const tp = Math.round(m.tp), fn = Math.round(m.fn), fp = Math.round(m.fp);
  const cells: string[] = [];
  for (let i = 0; i < 1000; i++) cells.push(i < tp ? COL.tp : i < tp + fn ? COL.fn : i < tp + fn + fp ? COL.fp : COL.tn);

  const pick = (v: string) => {
    setPreset(v);
    const p = PRESETS.find((x) => x.v === v)!;
    if (v !== 'custom') { setPrev(p.prev); setSens(p.sens); setSpec(p.spec); }
  };
  const ppv = Math.round(m.ppv * 1000) / 10;

  return (
    <Frame id="testmath" title="Why most positives can be false" sub="1,000 people take a test. Move prevalence and watch the share of true positives.">
      <Segmented value={preset} onChange={pick} options={PRESETS.map((p) => ({ v: p.v, l: p.l }))} />
      <p className="mt-1 text-xs text-muted-foreground">Preset figures are rounded teaching values, not test specifications.</p>
      <div className="mt-4 grid gap-5 md:grid-cols-[1fr_260px]">
        <svg viewBox="0 0 400 250" className="w-full" role="img" aria-label={`${tp} true positives, ${fp} false positives, ${fn} missed, out of 1,000`}>
          {cells.map((c, i) => (
            <circle key={i} cx={(i % 40) * 10 + 5} cy={Math.floor(i / 40) * 10 + 5} r={3.6} fill={c} />
          ))}
        </svg>
        <div className="space-y-3">
          <Slider label="Prevalence" value={prev} min={0.1} max={30} step={0.1} unit="%" onChange={(v) => { setPrev(v); setPreset('custom'); }} />
          <Slider label="Sensitivity" value={sens} min={50} max={99.9} step={0.1} unit="%" onChange={(v) => { setSens(v); setPreset('custom'); }} />
          <Slider label="Specificity" value={spec} min={50} max={99.9} step={0.1} unit="%" onChange={(v) => { setSpec(v); setPreset('custom'); }} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Positive predictive value" value={`${ppv}%`} tone={ppv < 50 ? COL.fp : COL.tp} />
            <Stat label="Negative predictive value" value={`${Math.round(m.npv * 1000) / 10}%`} />
          </div>
          <ul className="space-y-1 text-sm">
            <li><Dot c={COL.tp} /> {tp} true positives</li>
            <li><Dot c={COL.fp} /> {fp} false positives</li>
            <li><Dot c={COL.fn} /> {fn} missed (false negatives)</li>
          </ul>
        </div>
      </div>
      <p className="mt-3 text-sm">
        Of {tp + fp} positive results, <b>{tp}</b> are real. {ppv < 50 ? 'Most positives are false: rarity beats accuracy.' : 'With enough disease in the group, positives become trustworthy.'}
      </p>
    </Frame>
  );
}

const Dot = ({ c }: { c: string }) => <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: c }} />;
