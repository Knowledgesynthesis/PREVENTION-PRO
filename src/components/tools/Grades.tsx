import { useState } from 'react';
import { GRADE_INFO, AVOID_LIST } from '@/content/recs';
import { GradeBadge } from '@/components/ui/GradeBadge';
import { Cite } from '@/components/ui/Cite';
import type { Grade } from '@/content/types';
import { cn } from '@/lib/utils';
import { Frame } from './Frame';

const ORDER: Grade[] = ['A', 'B', 'C', 'D', 'I', 'Rec'];

/** Certainty × size of benefit grid, with the D and I list. */
export function GradesTool() {
  const [g, setG] = useState<Grade>('B');
  const info = GRADE_INFO[g];
  return (
    <Frame id="grades" title="What a grade tells you to do" sub="Tap a grade. Then see what the Task Force advises against or cannot judge." src={['uspstf-status']}>
      <div className="flex flex-wrap gap-2">
        {ORDER.map((x) => (
          <button key={x} type="button" onClick={() => setG(x)} className={cn('rounded-xl border p-2 transition', g === x ? 'ring-2 ring-primary' : 'hover:bg-muted')} aria-pressed={g === x}>
            <GradeBadge grade={x} size="lg" />
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-xl border p-3 fade-in" key={g}>
        <div className="font-semibold">{g === 'Rec' ? 'Guideline recommendation' : `Grade ${g}`}: {info.action}</div>
        <div className="text-sm text-muted-foreground">{info.meaning}</div>
      </div>
      <h4 className="mt-4 text-sm font-semibold">Commonly done, but graded D or I</h4>
      <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {AVOID_LIST.map((a) => (
          <li key={a.text} className="flex items-start gap-2 rounded-lg bg-muted/50 px-2 py-1.5 text-sm">
            <GradeBadge grade={a.grade} />
            <span className="flex-1">{a.text} <Cite ids={a.src} /></span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
