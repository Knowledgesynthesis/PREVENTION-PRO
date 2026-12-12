import type { Seg, VaxRow, View } from '@/content/vaccines';
import { KIND_INFO } from '@/content/vaccines';
import { cn } from '@/lib/utils';

function segsFor(r: VaxRow, view: View): Seg[] {
  if (view === 'aap') return r.aap ?? r.cdc;
  if (view === 'stayed') return r.stayed ?? r.cdc;
  return r.cdc;
}

/** Schedule grid: columns are ages, each row a vaccine; segments span columns. */
export function VaccineGrid({ cols, rows, view, open, onOpen, labelW = 130 }: { cols: string[]; rows: VaxRow[]; view: View; open: string | null; onOpen: (id: string) => void; labelW?: number }) {
  const n = cols.length;
  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: labelW + n * 46 }}>
        <div className="flex">
          <div style={{ width: labelW }} className="shrink-0" />
          <div className="grid flex-1" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {cols.map((c) => <div key={c} className="px-0.5 pb-1 text-center text-[10px] font-medium leading-tight text-muted-foreground">{c}</div>)}
          </div>
        </div>
        {rows.map((r) => {
          const segs = segsFor(r, view);
          const changed = view !== 'cdc' && ((view === 'aap' && r.aap) || (view === 'stayed' && r.stayed));
          return (
            <button key={r.id} type="button" onClick={() => onOpen(r.id)} aria-expanded={open === r.id} className={cn('flex w-full items-center rounded-lg py-0.5 text-left transition hover:bg-muted/60', open === r.id && 'bg-muted')}>
              <div style={{ width: labelW }} className="shrink-0 truncate pl-1 pr-2 text-xs font-medium">
                {r.name}{changed && <span className="ml-1 rounded bg-amber-400/80 px-1 text-[9px] font-bold text-amber-950">Δ</span>}
              </div>
              <div className="relative grid h-7 flex-1" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                {cols.map((c, i) => <div key={c} className={cn('border-l border-border/60', i % 2 ? 'bg-muted/30' : '')} />)}
                {segs.map((s, i) => (
                  <div key={i} title={`${KIND_INFO[s.kind].label}${s.text ? `: ${s.text}` : ''}`}
                    className={cn('absolute inset-y-0.5 flex items-center justify-center overflow-hidden whitespace-nowrap rounded px-1 text-[10px] font-semibold', KIND_INFO[s.kind].cls)}
                    style={{ left: `calc(${(s.from / n) * 100}% + 1px)`, width: `calc(${((s.to - s.from + 1) / n) * 100}% - 2px)` }}>
                    {s.text}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function KindLegend() {
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {Object.entries(KIND_INFO).map(([k, v]) => <span key={k} className="flex items-center gap-1"><span className={cn('inline-block h-3 w-5 rounded', v.cls)} />{v.label}</span>)}
      <span className="flex items-center gap-1"><span className="rounded bg-amber-400/80 px-1 text-[9px] font-bold text-amber-950">Δ</span>differs from CDC in this view</span>
    </div>
  );
}
