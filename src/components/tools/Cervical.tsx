import { useState } from 'react';
import { Slider, Toggle } from '@/components/ui/Controls';
import { Frame } from './Frame';

function plan(age: number, hyst: boolean, immuno: boolean, adequate: boolean, draft: boolean) {
  if (hyst) return 'Stop: cervix removed for benign reasons, no CIN2+ history (D)';
  if (immuno) return 'Outside this rule: use the HIV or immunocompromised schedule';
  if (age < 21) return 'No screening before 21 (D)';
  if (age <= 29) return 'Cytology every 3 years';
  if (age <= 65) return draft ? 'Primary HPV every 5 years (preferred; clinician- or self-collected). Cotest q5y or cytology q3y if HPV alone is not available' : 'Any of: HPV alone every 5 y, cotest every 5 y, or cytology every 3 y';
  return adequate ? 'Stop (D), if prior screening was adequate' : 'Keep screening until the adequacy criteria are met';
}

/** Compares the 2018 statement in force with the 2024 draft. */
export function CervicalTool() {
  const [age, setAge] = useState(34);
  const [hyst, setHyst] = useState(false);
  const [immuno, setImmuno] = useState(false);
  const [adequate, setAdequate] = useState(true);
  return (
    <Frame id="cervical" title="Cervical screening: in force vs draft" sub="The 2024 draft is not final. Final vote taken November 2026, not yet published." src={['uspstf-cervical', 'uspstf-cervical-draft']}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Slider label="Age" value={age} min={15} max={80} onChange={setAge} />
          <Toggle label="Hysterectomy with cervix removed" on={hyst} onChange={setHyst} hint="For benign reasons, no CIN2+ history" />
          <Toggle label="HIV or other immunocompromise" on={immuno} onChange={setImmuno} />
          {age > 65 && <Toggle label="Adequate prior screening" on={adequate} onChange={setAdequate} hint="3 negative cytologies or 2 negative cotests in 10 years, latest within 5" />}
        </div>
        <div className="grid gap-2">
          <div className="rounded-xl border-2 border-emerald-500/50 p-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">2018 statement (in force)</div>
            <div className="mt-1 font-medium">{plan(age, hyst, immuno, adequate, false)}</div>
          </div>
          <div className="rounded-xl border-2 border-dashed border-sky-500/50 p-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">2024 draft</div>
            <div className="mt-1 font-medium">{plan(age, hyst, immuno, adequate, true)}</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
