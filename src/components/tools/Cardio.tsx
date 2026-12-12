import { useState } from 'react';
import { Slider, Toggle, Verdict, type Tone } from '@/components/ui/Controls';
import { bpCategory, glucoseLabel } from '@/lib/engine';
import { Frame, Stat } from './Frame';

const BP_ZONES = [
  { k: 'normal', label: 'Normal', range: '<120 and <80', color: 'hsl(152 60% 45%)' },
  { k: 'elevated', label: 'Elevated', range: '120–129 and <80', color: 'hsl(48 90% 50%)' },
  { k: 'stage1', label: 'Stage 1', range: '130–139 or 80–89', color: 'hsl(25 90% 55%)' },
  { k: 'stage2', label: 'Stage 2', range: '≥140 or ≥90', color: 'hsl(0 72% 52%)' },
] as const;

/** Drag systolic and diastolic: the higher category wins. */
export function BpTool() {
  const [s, setS] = useState(134);
  const [d, setD] = useState(78);
  const [hi, setHi] = useState(false);
  const cat = bpCategory(s, d);
  const zone = BP_ZONES.find((z) => z.k === cat)!;
  const tx: { tone: Tone; t: string; w: string } =
    cat === 'normal' ? { tone: 'ok', t: 'No treatment', w: 'Keep healthy habits and recheck at routine visits.' }
      : cat === 'elevated' ? { tone: 'info', t: 'Lifestyle only', w: 'Diet, activity, weight, salt and alcohol. No medicine at this level.' }
        : cat === 'stage1' && hi ? { tone: 'warn', t: 'Medicine plus lifestyle now', w: 'Stage 1 with heart disease, diabetes, kidney disease or PREVENT 10-year CVD risk ≥7.5%. Target <130/80.' }
          : cat === 'stage1' ? { tone: 'info', t: 'Lifestyle for 3–6 months first', w: 'Start medicine if still ≥130/80 after that. Target <130/80.' }
            : { tone: 'stop', t: 'Two medicines plus lifestyle', w: 'Start two drug classes, ideally in one pill. Target <130/80.' };
  // plot: x = diastolic 60–110, y = systolic 100–180
  const X = (v: number) => ((v - 60) / 50) * 300;
  const Y = (v: number) => 200 - ((v - 100) / 80) * 200;
  return (
    <Frame id="bp" title="Read a blood pressure" sub="Categories from the 2025 AHA/ACC guideline (adults and teens 13+). Confirm at home before diagnosing." src={['aha-bp', 'aha-bp-risk', 'acc-hbp', 'uspstf-htn']}>
      <div className="grid gap-4 md:grid-cols-[1fr_300px]">
        <svg viewBox="0 0 300 200" className="w-full rounded-xl border" role="img" aria-label={`${s}/${d}: ${zone.label}`}>
          <rect x={0} y={0} width={300} height={200} fill={BP_ZONES[3].color} opacity={0.35} />
          <rect x={0} y={Y(140)} width={X(90)} height={200 - Y(140)} fill={BP_ZONES[2].color} opacity={0.4} />
          <rect x={0} y={Y(130)} width={X(80)} height={200 - Y(130)} fill={BP_ZONES[1].color} opacity={0.45} />
          <rect x={0} y={Y(120)} width={X(80)} height={200 - Y(120)} fill={BP_ZONES[0].color} opacity={0.45} />
          <circle cx={X(Math.min(110, Math.max(60, d)))} cy={Y(Math.min(180, Math.max(100, s)))} r={7} fill="hsl(var(--foreground))" stroke="hsl(var(--background))" strokeWidth={2} />
          <text x={4} y={14} fontSize={10} fill="currentColor">Systolic ↑</text>
          <text x={240} y={194} fontSize={10} fill="currentColor">Diastolic →</text>
        </svg>
        <div className="space-y-3">
          <Slider label="Systolic" value={s} min={90} max={200} unit=" mmHg" onChange={setS} />
          <Slider label="Diastolic" value={d} min={50} max={120} unit=" mmHg" onChange={setD} />
          <Toggle label="Higher risk" on={hi} onChange={setHi} hint="Heart disease, diabetes, chronic kidney disease or PREVENT 10-year CVD risk ≥7.5%" />
          <div className="rounded-xl p-3 text-center text-lg font-bold text-white" style={{ background: zone.color }}>{s}/{d}: {zone.label}</div>
          <Verdict tone={tx.tone} title={`Adults: ${tx.t}`}>{tx.w}</Verdict>
          <ul className="space-y-0.5 text-xs">
            {BP_ZONES.map((z) => <li key={z.k}><span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: z.color }} />{z.label}: {z.range}</li>)}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

const ACC_BANDS = [
  { max: 3, label: 'Low', goal: 'Lifestyle first; consider a moderate-intensity statin if LDL is 160–189 mg/dL' },
  { max: 5, label: 'Borderline', goal: 'Weigh risk enhancers; if treated, moderate intensity with LDL goal <100 mg/dL' },
  { max: 10, label: 'Intermediate', goal: 'Moderate- to high-intensity statin; LDL goal <100 mg/dL' },
  { max: 100, label: 'High', goal: 'High-intensity statin; LDL goal <70 mg/dL' },
];

/** The same patient through two risk tools. */
export function StatinTool() {
  const [pce, setPce] = useState(11);
  const [prev, setPrev] = useState(6);
  const [age, setAge] = useState(56);
  const [rf, setRf] = useState(true);
  const usp: { tone: Tone; t: string; w: string } =
    age < 40 || age > 75 ? { tone: 'info', t: age > 75 ? 'Starting at 76+: I' : 'Under 40: outside the rule', w: 'USPSTF covers starting a statin at 40–75.' }
      : !rf ? { tone: 'info', t: 'No risk factor: rule does not apply', w: 'Needs dyslipidemia, diabetes, hypertension or smoking.' }
        : pce >= 10 ? { tone: 'ok', t: 'B: start a statin', w: `PCE ${pce}% with a risk factor.` }
          : pce >= 7.5 ? { tone: 'warn', t: 'C: shared decision', w: `PCE ${pce}% (7.5–<10%).` }
            : { tone: 'info', t: 'Below the USPSTF threshold', w: `PCE ${pce}% (<7.5%).` };
  const band = ACC_BANDS.find((b) => prev < b.max)!;
  const pos = (v: number) => `${Math.min(100, (v / 20) * 100)}%`;
  return (
    <Frame id="statin" title="Statin decision: two calculators" sub="USPSTF uses the Pooled Cohort Equations. The 2026 ACC/AHA guideline uses PREVENT, which reads lower, so its bands are lower." src={['uspstf-statin', 'acc-lipid', 'uic-lipid', 'afp-lipid']}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <Slider label="Age" value={age} min={30} max={85} onChange={setAge} />
          <Toggle label="Has ≥1 risk factor" on={rf} onChange={setRf} hint="Dyslipidemia, diabetes, hypertension or smoking" />
          <Slider label="PCE 10-year risk" value={pce} min={1} max={30} step={0.5} unit="%" onChange={setPce} />
          <Verdict tone={usp.tone} title={`USPSTF: ${usp.t}`}>{usp.w}</Verdict>
        </div>
        <div className="space-y-3">
          <Slider label="PREVENT 10-year risk" value={prev} min={0.5} max={20} step={0.5} unit="%" onChange={setPrev} />
          <div className="relative">
            <div className="flex h-7 overflow-hidden rounded-lg text-[10px] font-semibold text-white">
              <div className="flex items-center justify-center bg-emerald-500" style={{ width: '15%' }}>Low</div>
              <div className="flex items-center justify-center bg-yellow-500" style={{ width: '10%' }}>Bord.</div>
              <div className="flex items-center justify-center bg-orange-500" style={{ width: '25%' }}>Interm.</div>
              <div className="flex items-center justify-center bg-rose-600" style={{ width: '50%' }}>High</div>
            </div>
            <div className="absolute -top-1 h-9 w-0.5 bg-foreground" style={{ left: pos(prev) }} aria-hidden />
            <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>0</span><span>3</span><span>5</span><span>10</span><span>20%</span></div>
          </div>
          <Verdict tone={band.label === 'High' ? 'ok' : band.label === 'Low' ? 'info' : 'warn'} title={`ACC/AHA 2026: ${band.label} risk`}>{band.goal}. Lp(a) ≥50 mg/dL counts as a risk enhancer.</Verdict>
        </div>
      </div>
      <ul className="mt-3 list-disc space-y-0.5 pl-5 text-xs text-muted-foreground">
        <li>Statin whatever the score: LDL ≥190 mg/dL (maximally tolerated statin), diabetes at 40–75 (at least moderate intensity; high if PREVENT ≥10% or several risk factors) and established ASCVD (LDL goal &lt;55 mg/dL).</li>
        <li>Coronary calcium at borderline or intermediate risk (men 40+, women 45+): a score of 0 lets you defer and recheck in 3–7 years; any score above 0 favors treating.</li>
      </ul>
    </Frame>
  );
}

/** A1C, fasting and OGTT against the cut-offs. */
export function GlucoseTool() {
  const [a1c, setA1c] = useState(6.1);
  const [fpg, setFpg] = useState(104);
  const [ogtt, setOgtt] = useState(150);
  const items = [
    { name: 'A1C', v: a1c, unit: '%', lo: 4.5, hi: 8, pre: 5.7, dm: 6.5, set: setA1c, step: 0.1 },
    { name: 'Fasting glucose', v: fpg, unit: ' mg/dL', lo: 70, hi: 160, pre: 100, dm: 126, set: setFpg, step: 1 },
    { name: '2-h OGTT (75 g)', v: ogtt, unit: ' mg/dL', lo: 80, hi: 260, pre: 140, dm: 200, set: setOgtt, step: 1 },
  ];
  const label = glucoseLabel(a1c, fpg, ogtt);
  const n = [a1c >= 6.5, fpg >= 126, ogtt >= 200].filter(Boolean).length;
  return (
    <Frame id="glucose" title="Read a glucose test" sub="ADA 2026 cut-offs. Without clear hyperglycemia, diabetes needs two abnormal results." src={['ada-dx', 'uspstf-dm']}>
      <div className="space-y-4">
        {items.map((it) => {
          const p = (x: number) => `${((x - it.lo) / (it.hi - it.lo)) * 100}%`;
          return (
            <div key={it.name}>
              <div className="flex justify-between text-sm"><span className="font-medium">{it.name}</span><span className="font-semibold tabular-nums">{it.v}{it.unit}</span></div>
              <div className="relative mt-1 h-3 rounded-full" style={{ background: `linear-gradient(to right, hsl(152 60% 45%) 0 ${p(it.pre)}, hsl(42 90% 50%) ${p(it.pre)} ${p(it.dm)}, hsl(0 72% 52%) ${p(it.dm)} 100%)` }} />
              <input type="range" min={it.lo} max={it.hi} step={it.step} value={it.v} onChange={(e) => it.set(Number(e.target.value))} className="w-full" aria-label={it.name} />
              <div className="relative h-3 text-[10px] text-muted-foreground">
                <span className="absolute -translate-x-1/2" style={{ left: p(it.pre) }}>{it.pre}</span>
                <span className="absolute -translate-x-1/2" style={{ left: p(it.dm) }}>{it.dm}</span>
              </div>
            </div>
          );
        })}
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Category" value={label === 'diabetes' ? 'Diabetes range' : label === 'prediabetes' ? 'Prediabetes' : 'Normal'} />
          <Stat label="Tests in diabetes range" value={n} />
        </div>
        <Verdict tone={label === 'normal' ? 'ok' : 'warn'} title={label === 'diabetes' ? (n >= 2 ? 'Diabetes: two abnormal results' : 'Diabetes range on one test: confirm with a second') : label === 'prediabetes' ? 'Prediabetes: retest yearly, refer to a lifestyle program' : 'Normal: repeat every 3 years'} />
      </div>
    </Frame>
  );
}
