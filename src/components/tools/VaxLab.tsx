import { useState } from 'react';
import { Slider, Toggle, Verdict } from '@/components/ui/Controls';
import { hpvDoses, rotaOk, rsvMab } from '@/lib/engine';
import { Frame } from './Frame';

export function HpvLab() {
  const [age, setAge] = useState(13);
  const [imm, setImm] = useState(false);
  const r = hpvDoses(age, imm);
  return (
    <Frame id="hpv" title="HPV: how many doses?" sub="The starting age decides the series." src={['cdc-child-notes', 'cdc-adult-notes']}>
      <Slider label="Age at first dose" value={age} min={8} max={50} onChange={setAge} />
      <Toggle label="Immunocompromised" on={imm} onChange={setImm} />
      <div className="mt-3 flex items-center gap-3">
        <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className={`h-8 w-8 rounded-full ${i < r.n ? 'bg-emerald-500' : 'bg-muted'}`} />)}</div>
        <div className="text-sm font-medium">{r.plan}</div>
      </div>
    </Frame>
  );
}

export function RotaLab() {
  const [wk, setWk] = useState(14);
  const [first, setFirst] = useState(true);
  const r = rotaOk(wk, first);
  const p = (w: number) => `${(w / 40) * 100}%`;
  return (
    <Frame id="rota" title="Rotavirus: inside the window?" sub="Start from 6 weeks and before 15 weeks 0 days. No dose after 8 months 0 days." src={['cdc-child-notes']}>
      <Slider label="Age in weeks" value={wk} min={0} max={40} step={0.5} onChange={setWk} hint={`About ${(wk / 4.345).toFixed(1)} months`} />
      <Toggle label="This would be the first dose" on={first} onChange={setFirst} />
      <div className="relative mt-3 h-6 rounded bg-muted">
        <div className="absolute inset-y-0 rounded bg-emerald-500/70" style={{ left: p(6), width: `calc(${p(15)} - ${p(6)})` }} title="Start window" />
        <div className="absolute inset-y-1.5 rounded bg-emerald-500/35" style={{ left: p(15), width: `calc(${p(34.7)} - ${p(15)})` }} title="Later doses only" />
        <div className="absolute -top-1 h-8 w-0.5 bg-foreground" style={{ left: p(wk) }} />
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>0</span><span>6 wk</span><span>15 wk</span><span>8 mo</span><span /></div>
      <div className="mt-3"><Verdict tone={r.ok ? 'ok' : 'stop'} title={r.ok ? 'Give' : 'Do not give'}>{r.why}</Verdict></div>
    </Frame>
  );
}

export function RsvLab() {
  const [mo, setMo] = useState(2);
  const [kg, setKg] = useState(4.5);
  const [mat, setMat] = useState<number | null>(null);
  const [hr, setHr] = useState(false);
  const r = rsvMab(mo, mat, hr, kg);
  return (
    <Frame id="rsvmab" title="Infant RSV antibody" sub="For the RSV season (about October–March). Nirsevimab is dosed by weight; clesrovimab is one dose." src={['mmwr-rsv-infant', 'lbl-nirsevimab', 'cdc-rsv', 'immunize-rsv']}>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          <Slider label="Age" value={mo} min={0} max={24} unit=" mo" onChange={setMo} />
          {mo < 8 && <Slider label="Weight" value={kg} min={1.5} max={10} step={0.1} unit=" kg" onChange={setKg} />}
          {mo < 8 && <Toggle label="Mother got RSV vaccine in pregnancy" on={mat !== null} onChange={(v) => setMat(v ? 20 : null)} />}
          {mo < 8 && mat !== null && <Slider label="Days from maternal vaccine to birth" value={mat} min={0} max={60} onChange={setMat} />}
          {mo >= 8 && <Toggle label="High risk for the second season" on={hr} onChange={setHr} hint="Chronic lung disease of prematurity needing support in the 6 months before the season, severe immunocompromise, severe cystic fibrosis (prior hospital stay, lasting imaging changes or weight-for-length below the 10th percentile), American Indian or Alaska Native" />}
        </div>
        <Verdict tone={r.give ? 'ok' : 'info'} title={r.give ? r.dose : 'Not indicated'}>{r.why}</Verdict>
      </div>
    </Frame>
  );
}
