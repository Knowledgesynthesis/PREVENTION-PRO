import { GRADE_INFO } from '@/content/recs';
import type { Grade } from '@/content/types';

/** Grade letter in its color. "Rec" shows as a guideline badge. */
export function GradeBadge({ grade, size = 'sm' }: { grade: Grade; size?: 'sm' | 'lg' }) {
  const g = GRADE_INFO[grade];
  const big = size === 'lg';
  return (
    <span
      title={`${g.name}: ${g.meaning}`}
      className={`inline-flex shrink-0 items-center justify-center rounded-md font-bold text-white ${big ? 'h-8 min-w-8 px-1.5 text-base' : 'h-5 min-w-5 px-1 text-[11px]'}`}
      style={{ background: `hsl(${g.color})` }}
    >
      {grade}
    </span>
  );
}
