import type { Rec } from '@/content/types';
import { Card } from './Card';
import { Cite } from './Cite';
import { GradeBadge } from './GradeBadge';

/** One recommendation: grade, who, what, traps, status. */
export function RecCard({ r }: { r: Rec }) {
  return (
    <Card className="flex flex-col gap-2 p-4">
      <div className="flex items-start gap-3">
        <GradeBadge grade={r.grade} size="lg" />
        <div className="flex-1">
          <div className="font-semibold leading-tight">{r.name}{r.sex && <span className="ml-1 text-xs text-muted-foreground">{r.sex === 'F' ? 'female' : 'male'}</span>}</div>
          <div className="text-xs text-muted-foreground">{r.org} {r.year}</div>
        </div>
      </div>
      <div className="text-sm"><span className="font-medium">Who: </span>{r.who}</div>
      <div className="text-sm"><span className="font-medium">Do: </span>{r.what}</div>
      {r.status && <div className="rounded-lg bg-amber-500/15 px-2 py-1 text-xs text-amber-900 dark:text-amber-200">{r.status}</div>}
      {r.traps && r.traps.length > 0 && (
        <ul className="space-y-1 border-t pt-2 text-xs text-muted-foreground">
          {r.traps.map((t) => <li key={t} className="flex gap-1.5"><span className="font-bold text-rose-500">!</span>{t}</li>)}
        </ul>
      )}
      <Cite ids={r.src} className="mt-auto" />
    </Card>
  );
}
