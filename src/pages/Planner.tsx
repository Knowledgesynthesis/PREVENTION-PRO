import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Printer, RotateCcw } from 'lucide-react';
import { useProgress } from '@/store/progress';
import { plan, vaxPlan } from '@/lib/engine';
import { DOMAINS, REC } from '@/content/recs';
import type { Level, Profile } from '@/content/types';
import { Slider, Segmented, Toggle } from '@/components/ui/Controls';
import { Card } from '@/components/ui/Card';
import { Cite } from '@/components/ui/Cite';
import { GradeBadge } from '@/components/ui/GradeBadge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const LEVELS: { id: Level; title: string; cls: string }[] = [
  { id: 'do', title: 'Do', cls: 'border-emerald-500/50 bg-emerald-500/5' },
  { id: 'discuss', title: 'Decide together', cls: 'border-amber-500/50 bg-amber-500/5' },
  { id: 'avoid', title: 'Do not do', cls: 'border-rose-500/50 bg-rose-500/5' },
  { id: 'info', title: 'Good to know', cls: 'border-sky-500/40 bg-sky-500/5' },
];

const PRESETS: { name: string; p: Partial<Profile> }[] = [
  { name: '24 F', p: { age: 24, sex: 'F', pregnant: false, smoke: 'never', packYears: 0, quitYears: 0, bmi: 22, sexActive: true, cvdRisk: false, pce: 1, hivRisk: false, boneRisk: false, fallRisk: false, famCRC: 'none', hyst: false, immuno: false, chronic: false } },
  { name: 'Pregnant 30', p: { age: 30, sex: 'F', pregnant: true, smoke: 'never', packYears: 0, quitYears: 0, bmi: 27, sexActive: true, cvdRisk: false, pce: 1, hivRisk: false, boneRisk: false, fallRisk: false, famCRC: 'none', hyst: false, immuno: false, chronic: false } },
  { name: '58 M smoker', p: { age: 58, sex: 'M', pregnant: false, smoke: 'current', packYears: 35, quitYears: 0, bmi: 31, sexActive: true, cvdRisk: true, pce: 14, hivRisk: false, boneRisk: false, fallRisk: false, famCRC: 'none', hyst: false, immuno: false, chronic: false } },
  { name: '70 F', p: { age: 70, sex: 'F', pregnant: false, smoke: 'former', packYears: 10, quitYears: 30, bmi: 24, sexActive: false, cvdRisk: true, pce: 18, hivRisk: false, boneRisk: false, fallRisk: true, famCRC: 'none', hyst: false, immuno: false, chronic: true } },
];

export default function Planner() {
  const p = useProgress((s) => s.profile);
  const set = useProgress((s) => s.setProfile);
  const resetProfile = useProgress((s) => s.resetProfile);
  const visit = useProgress((s) => s.visit);
  const use = useProgress((s) => s.use);
  useEffect(() => visit('planner'), [visit]);
  const items = useMemo(() => plan(p), [p]);
  const vax = useMemo(() => vaxPlan(p), [p]);
  const F = p.sex === 'F';
  const upd = (x: Partial<Profile>) => { set(x); use('planner'); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Prevention planner</h1>
          <p className="text-muted-foreground">Describe a patient. The list updates as you go, with grade, reason and source for each item.</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4" /> Print</Button>
          <Button variant="ghost" onClick={resetProfile}><RotateCcw className="h-4 w-4" /> Reset</Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 print:hidden">
        <span className="self-center text-sm text-muted-foreground">Try:</span>
        {PRESETS.map((x) => <button key={x.name} type="button" onClick={() => upd(x.p)} className="rounded-full border px-3 py-1 text-sm hover:bg-muted">{x.name}</button>)}
      </div>

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <Card className="h-fit space-y-3 p-4 print:hidden lg:sticky lg:top-20">
          <Slider label="Age" value={p.age} min={12} max={90} onChange={(age) => upd({ age })} />
          <Segmented label="Sex" value={p.sex} onChange={(sex) => upd({ sex, pregnant: sex === 'M' ? false : p.pregnant, hyst: sex === 'M' ? false : p.hyst })} options={[{ v: 'F', l: 'Female' }, { v: 'M', l: 'Male' }]} />
          {F && p.age <= 50 && <Toggle label="Pregnant" on={p.pregnant} onChange={(pregnant) => upd({ pregnant })} />}
          <Segmented label="Tobacco" value={p.smoke} onChange={(smoke) => upd({ smoke })} options={[{ v: 'never', l: 'Never' }, { v: 'current', l: 'Smokes' }, { v: 'former', l: 'Quit' }]} />
          {p.smoke !== 'never' && <Slider label="Pack-years" value={p.packYears} min={0} max={80} onChange={(packYears) => upd({ packYears })} />}
          {p.smoke === 'former' && <Slider label="Years since quitting" value={p.quitYears} min={0} max={50} onChange={(quitYears) => upd({ quitYears })} />}
          <Slider label="BMI" value={p.bmi} min={16} max={50} onChange={(bmi) => upd({ bmi })} />
          <Toggle label="Asian ancestry" on={p.asian} onChange={(asian) => upd({ asian })} hint="Lower BMI cut-off (23) for diabetes screening" />
          <Toggle label="CVD risk factor" on={p.cvdRisk} onChange={(cvdRisk) => upd({ cvdRisk })} hint="Dyslipidemia, diabetes, hypertension or smoking" />
          {p.cvdRisk && p.age >= 40 && <Slider label="PCE 10-year ASCVD risk" value={p.pce} min={0} max={40} step={0.5} unit="%" onChange={(pce) => upd({ pce })} />}
          <Segmented label="Colorectal cancer in a parent, sibling or child" value={p.famCRC} onChange={(famCRC) => upd({ famCRC })} options={[{ v: 'none', l: 'None' }, { v: 'one60plus', l: '1 at ≥60' }, { v: 'oneUnder60', l: '1 <60' }, { v: 'two', l: '2+' }]} />
          <Toggle label="Sexually active" on={p.sexActive} onChange={(sexActive) => upd({ sexActive })} />
          <Toggle label="HIV risk" on={p.hivRisk} onChange={(hivRisk) => upd({ hivRisk })} hint="Partner with HIV, recent STI, inconsistent condoms, injection drug use" />
          <Toggle label="Hepatitis B risk" on={p.hbvRisk} onChange={(hbvRisk) => upd({ hbvRisk })} hint="Born where HBV ≥2%, injection drug use, MSM, HIV, HBV contact" />
          <Toggle label="Chronic heart, lung, kidney or liver disease, or diabetes" on={p.chronic} onChange={(chronic) => upd({ chronic })} />
          <Toggle label="Immunocompromised" on={p.immuno} onChange={(immuno) => upd({ immuno })} />
          {F && p.age < 65 && p.age >= 40 && <Toggle label="Postmenopausal with a fracture risk factor" on={p.boneRisk} onChange={(boneRisk) => upd({ boneRisk })} />}
          {p.age >= 65 && <Toggle label="Fall risk" on={p.fallRisk} onChange={(fallRisk) => upd({ fallRisk })} hint="Fell in the past year, unsteady, or worried about falling" />}
          {F && <Toggle label="Hysterectomy, cervix removed" on={p.hyst} onChange={(hyst) => upd({ hyst })} hint="Benign reason, no CIN2+ history" />}
        </Card>

        <div className="space-y-4">
          <div className="rounded-xl bg-muted/50 p-3 text-sm">
            <b>{p.age}-year-old {p.pregnant ? 'pregnant woman' : F ? 'woman' : 'man'}</b>
            {p.smoke !== 'never' && `, ${p.smoke === 'current' ? 'smokes' : `quit ${p.quitYears} y ago`} (${p.packYears} pack-years)`}, BMI {p.bmi}.
            <span className="ml-1 text-muted-foreground">{items.filter((x) => x.v.level === 'do').length} to do, {items.filter((x) => x.v.level === 'discuss').length} to discuss.</span>
          </div>
          {LEVELS.map((L) => {
            const rows = items.filter((x) => x.v.level === L.id);
            if (!rows.length) return null;
            return (
              <section key={L.id} className={cn('rounded-2xl border-2 p-3', L.cls)}>
                <h2 className="mb-2 font-semibold">{L.title} <span className="text-sm font-normal text-muted-foreground">({rows.length})</span></h2>
                <ul className="space-y-2">
                  {rows.map((r) => {
                    const d = DOMAINS.find((x) => x.id === r.domain);
                    return (
                      <li key={r.id} className="flex items-start gap-2 rounded-xl bg-background p-2.5 fade-in" style={{ borderLeft: `3px solid hsl(${d?.hue ?? 160} 70% 50%)` }}>
                        <GradeBadge grade={r.grade as never} />
                        <div className="flex-1 text-sm">
                          <div className="font-medium">{r.v.what}</div>
                          <div className="text-muted-foreground">{r.name}: {r.v.why}</div>
                          {REC[r.id]?.status && <div className="mt-0.5 text-xs text-sky-700 dark:text-sky-300">{REC[r.id].status}</div>}
                        </div>
                        <Cite ids={r.src} className="print:hidden" />
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
          <section className="rounded-2xl border-2 border-teal-500/40 bg-teal-500/5 p-3">
            <h2 className="mb-2 font-semibold">Vaccines to check <span className="text-sm font-normal text-muted-foreground">(CDC schedule in effect)</span></h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {vax.map((v) => (
                <li key={v.name + v.what} className="rounded-xl bg-background p-2.5 text-sm">
                  <div className="font-medium">{v.name}</div>
                  <div className="text-muted-foreground">{v.what}</div>
                  <Cite ids={v.src} className="mt-1 print:hidden" />
                </li>
              ))}
            </ul>
            <Link to="/vaccines" className="mt-2 inline-block text-sm font-medium text-primary print:hidden">See the full schedules →</Link>
          </section>
          <p className="text-xs text-muted-foreground">Average-risk rules. High-risk genetics, prior cancers and symptoms need their own pathways.</p>
        </div>
      </div>
    </div>
  );
}
