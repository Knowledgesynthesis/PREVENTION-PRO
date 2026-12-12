import { useMemo, useState } from 'react';
import { Check, RotateCcw, Shuffle, X } from 'lucide-react';
import { RECS, DOMAINS } from '@/content/recs';
import { ADULT_ROWS, CHILD_ROWS } from '@/content/vaccines';
import { PREG } from '@/content/pregnancy';
import { useProgress } from '@/store/progress';
import { Button } from '@/components/ui/Button';
import { Cite } from '@/components/ui/Cite';
import { GradeBadge } from '@/components/ui/GradeBadge';
import type { Grade } from '@/content/types';
import { cn } from '@/lib/utils';

interface FC { id: string; deck: string; hue: number; front: string; prompt: string; lines: [string, string][]; grade?: Grade; src: string[] }

const hueOf = (d: string) => DOMAINS.find((x) => x.id === d)?.hue ?? 160;
const ALL: FC[] = [
  ...RECS.map((r) => ({
    id: `rec-${r.id}`, deck: r.domain === 'pregnancy' || r.domain === 'child' ? 'Pregnancy and children' : 'Screening and prevention', hue: hueOf(r.domain), front: r.name, prompt: 'Who, what, how often, and the grade?',
    lines: [['Who', r.who], ['What', r.what], ...(r.traps?.[0] ? [['Trap', r.traps[0]] as [string, string]] : [])] as [string, string][], grade: r.grade, src: r.src,
  })),
  ...CHILD_ROWS.map((v) => ({ id: `cv-${v.id}`, deck: 'Child vaccines', hue: 150, front: v.name, prompt: 'Doses, ages and the key limit?', lines: [['Rule', v.rule]] as [string, string][], src: v.src })),
  ...ADULT_ROWS.map((v) => ({ id: `av-${v.id}`, deck: 'Adult vaccines', hue: 150, front: `${v.name} (adults)`, prompt: 'Who gets it, and how many doses?', lines: [['Rule', v.rule]] as [string, string][], src: v.src })),
  ...PREG.map((p) => ({ id: `pg-${p.id}`, deck: 'Pregnancy and children', hue: 300, front: `Pregnancy: ${p.title}`, prompt: 'When, and what exactly?', lines: [['When', p.from < 0 ? 'Before pregnancy' : p.from >= 40 ? 'Birth and after' : `Weeks ${p.from}–${p.to}`], ['Rule', p.detail]] as [string, string][], src: p.src })),
];
const DECKS = ['All', 'Screening and prevention', 'Child vaccines', 'Adult vaccines', 'Pregnancy and children'];

export default function Flashcards() {
  const known = useProgress((s) => s.known);
  const setKnown = useProgress((s) => s.setKnown);
  const [deckName, setDeckName] = useState('All');
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => {
    const d = ALL.filter((c) => (deckName === 'All' || c.deck === deckName) && (!onlyUnknown || !known[c.id]));
    if (!seed) return d;
    return [...d].sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onlyUnknown, seed, deckName]);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const c = deck[Math.min(i, deck.length - 1)];
  const knownCount = ALL.filter((x) => known[x.id]).length;

  const go = (k: boolean) => {
    if (!c) return;
    setKnown(c.id, k);
    setFlip(false);
    setI((x) => (x + 1) % Math.max(1, deck.length));
  };
  const restart = () => { setI(0); setFlip(false); };

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">Flashcards</h1>
      <p className="text-muted-foreground">Say the rule out loud, then flip. {knownCount}/{ALL.length} marked known.</p>
      <div className="my-3 flex flex-wrap gap-1">
        {DECKS.map((d) => (
          <button key={d} type="button" aria-pressed={deckName === d} onClick={() => { setDeckName(d); restart(); }} className={cn('rounded-full border px-3 py-1 text-xs', deckName === d ? 'border-primary bg-primary/10 font-semibold' : 'hover:bg-muted')}>{d}</button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => { setSeed((s) => s + 1); restart(); }}><Shuffle className="h-4 w-4" /> Shuffle</Button>
        <Button variant={onlyUnknown ? 'primary' : 'outline'} onClick={() => { setOnlyUnknown(!onlyUnknown); restart(); }}>Only ones I don't know</Button>
      </div>
      {!c ? (
        <div className="rounded-2xl border p-8 text-center">All known. <button className="font-medium text-primary" onClick={() => setOnlyUnknown(false)}>Show all</button></div>
      ) : (
        <>
          <div className="[perspective:1200px]">
            <button type="button" onClick={() => setFlip(!flip)} aria-label={flip ? 'Show front' : 'Show answer'} className="relative h-80 w-full transition-transform duration-500 [transform-style:preserve-3d]" style={{ transform: flip ? 'rotateY(180deg)' : undefined }}>
              <div aria-hidden={flip} className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 bg-card p-6 [backface-visibility:hidden]" style={{ borderColor: `hsl(${c.hue} 70% 50%)` }}>
                <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c.deck}</div>
                <div className="mt-2 text-center text-3xl font-bold">{c.front}</div>
                <div className="mt-6 text-sm text-muted-foreground">{c.prompt} Tap to flip.</div>
              </div>
              <div aria-hidden={!flip} className="absolute inset-0 overflow-auto rounded-3xl border-2 bg-card p-5 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ borderColor: `hsl(${c.hue} 70% 50%)` }}>
                <div className="flex items-center gap-2 font-bold">{c.grade && <GradeBadge grade={c.grade} />}{c.front}</div>
                {c.lines.map(([k, v]) => <div key={k} className="mt-2 text-sm"><b>{k}:</b> {v}</div>)}
              </div>
            </button>
          </div>
          {flip && <div className="mt-2"><Cite ids={c.src} /></div>}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm tabular-nums text-muted-foreground">{Math.min(i, deck.length - 1) + 1} / {deck.length}</span>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => go(false)} className={cn(known[c.id] === false && 'border-rose-500')}><X className="h-4 w-4 text-rose-500" /> Again</Button>
              <Button onClick={() => go(true)}><Check className="h-4 w-4" /> Knew it</Button>
            </div>
          </div>
          <button className="mt-6 inline-flex items-center gap-1 text-xs text-muted-foreground" onClick={() => ALL.forEach((x) => setKnown(x.id, false))}><RotateCcw className="h-3 w-3" /> Reset card progress</button>
        </>
      )}
    </div>
  );
}
