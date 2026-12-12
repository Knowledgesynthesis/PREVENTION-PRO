import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { boneTreat, tScoreLabel } from '@/lib/engine';
import { Frame } from './Frame';

export function BoneTool() {
  const [t, setT] = useState(-1.8);
  const [major, setMajor] = useState(14);
  const [hip, setHip] = useState(2.4);
  const [fx, setFx] = useState(false);
  const r = boneTreat(t, fx, major, hip);
  const pos = `${((t + 4) / 6) * 100}%`;
  return (
    <Frame id="bone" title="DXA plus FRAX: treat or not?" sub="BHOF 2022 thresholds for postmenopausal women and men 50+." src={['bhof', 'uspstf-osteo']}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <Slider label="Lowest T-score (hip or spine)" value={t} min={-4} max={2} step={0.1} onChange={(v) => setT(Math.round(v * 10) / 10)} />
          <div className="relative">
            <div className="flex h-6 overflow-hidden rounded-lg text-[10px] font-semibold text-white">
              <div className="flex items-center justify-center bg-rose-600" style={{ width: '25%' }}>Osteoporosis</div>
              <div className="flex items-center justify-center bg-amber-500" style={{ width: '25%' }}>Low mass</div>
              <div className="flex items-center justify-center bg-emerald-600" style={{ width: '50%' }}>Normal</div>
            </div>
            <div className="absolute -top-1 h-8 w-0.5 bg-foreground" style={{ left: pos }} aria-hidden />
            <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>-4</span><span>-2.5</span><span>-1</span><span>+2</span></div>
          </div>
          <Slider label="FRAX major osteoporotic fracture" value={major} min={1} max={50} step={0.5} unit="%" onChange={setMajor} hint="Treat threshold 20%" />
          <Slider label="FRAX hip fracture" value={hip} min={0.1} max={15} step={0.1} unit="%" onChange={setHip} hint="Treat threshold 3%" />
          <Toggle label="Hip or vertebral fracture" on={fx} onChange={setFx} />
        </div>
        <div className="space-y-3">
          <div className="text-center text-2xl font-bold capitalize">{tScoreLabel(t)}</div>
          <Verdict tone={r.treat ? 'warn' : 'ok'} title={r.treat ? 'Treat' : 'No drug treatment now'}>{r.why}</Verdict>
          <p className="text-xs text-muted-foreground">Screening rule (USPSTF B): women 65+; postmenopausal women under 65 with a risk factor and a high score on a risk tool. Men: I.</p>
        </div>
      </div>
    </Frame>
  );
}

export function FallsTool() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [c, setC] = useState(false);
  const risk = a || b || c;
  return (
    <Frame id="falls" title="STEADI: three questions" sub="For adults 65+. Any yes means increased fall risk." src={['steadi', 'uspstf-falls']}>
      <div className="grid gap-2 sm:grid-cols-3">
        <Toggle label="Fallen in the past year?" on={a} onChange={setA} />
        <Toggle label="Unsteady when standing or walking?" on={b} onChange={setB} />
        <Toggle label="Worried about falling?" on={c} onChange={setC} />
      </div>
      <div className="mt-3">
        <Verdict tone={risk ? 'warn' : 'ok'} title={risk ? 'Increased risk: prescribe exercise (B)' : 'Not at increased risk now: rescreen yearly'}>
          {risk ? 'Gait, balance and strength training. Consider a multifactorial plan (C): gait test, sedating medicines, vision, feet, orthostatic BP, home hazards. Vitamin D does not prevent falls.' : 'Encourage activity with balance training (Physical Activity Guidelines).'}
        </Verdict>
      </div>
    </Frame>
  );
}
