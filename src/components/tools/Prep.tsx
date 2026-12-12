import { useState } from 'react';
import { Toggle } from '@/components/ui/Controls';
import { cn } from '@/lib/utils';
import { Frame } from './Frame';

const OPTIONS = [
  { id: 'tdf', name: 'TDF/FTC', how: 'Pill daily', vaginal: true, kidney: 'Avoid if CrCl <60', note: 'Generic. Also on demand (2-1-1) for anal sex between men, off label.' },
  { id: 'taf', name: 'TAF/FTC', how: 'Pill daily', vaginal: false, kidney: 'CrCl ≥30', note: 'Not studied for receptive vaginal sex.' },
  { id: 'cab', name: 'Cabotegravir', how: 'Injection every 2 months', vaginal: true, kidney: 'No renal limit', note: '600 mg IM: 2 starting doses 1 month apart, then every 2 months. HIV RNA test before each.' },
  { id: 'len', name: 'Lenacapavir', how: 'Injection every 6 months', vaginal: true, kidney: 'No renal limit', note: '927 mg SC plus oral tablets on days 1 and 2, then SC every 6 months. FDA 2025; newer than the USPSTF statement.' },
];

/** Filter PrEP options by exposure and preferences. */
export function PrepTool() {
  const [vag, setVag] = useState(false);
  const [inj, setInj] = useState(false);
  const [ckd, setCkd] = useState(false);
  const fits = (o: (typeof OPTIONS)[number]) => (!vag || o.vaginal) && (!inj || o.how.startsWith('Injection')) && (!ckd || o.id !== 'tdf');
  return (
    <Frame id="prep" title="Pick a PrEP option" sub="All four work when taken as directed. Test for HIV before starting and before every injection." src={['uspstf-prep', 'mmwr-prep', 'mmwr-doxy']}>
      <div className="grid gap-2 sm:grid-cols-3">
        <Toggle label="Receptive vaginal sex" on={vag} onChange={setVag} />
        <Toggle label="Prefers injections" on={inj} onChange={setInj} />
        <Toggle label="CrCl below 60" on={ckd} onChange={setCkd} />
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {OPTIONS.map((o) => (
          <div key={o.id} className={cn('rounded-xl border p-3 transition', fits(o) ? 'border-sky-500/60 bg-sky-500/5' : 'opacity-40')}>
            <div className="flex items-baseline justify-between"><span className="font-semibold">{o.name}</span><span className="text-xs text-muted-foreground">{o.how}</span></div>
            <div className="mt-1 text-sm">{o.note}</div>
            <div className="mt-1 text-xs text-muted-foreground">Kidney: {o.kidney}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm"><b>Doxy-PEP</b> is separate: doxycycline 200 mg once, within 72 hours after sex, for men who have sex with men and transgender women with a bacterial STI in the past year (CDC 2024).</p>
    </Frame>
  );
}
