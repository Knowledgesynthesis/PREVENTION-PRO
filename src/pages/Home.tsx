import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, GraduationCap, Map as MapIcon, Stethoscope, Syringe, Baby } from 'lucide-react';
import { useProgress } from '@/store/progress';
import { MASTERY_PAGES, topicMastery } from '@/lib/mastery';
import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';
import { Card } from '@/components/ui/Card';
import { Ring } from '@/components/ui/Ring';

const TILES = [
  { to: '/planner', icon: ClipboardCheck, title: 'Planner', text: 'Enter a patient. Get what to do, what to discuss and what to skip, with sources.', hue: 160 },
  { to: '/map', icon: MapIcon, title: 'Lifespan map', text: 'Every screening rule on one age line, colored by grade.', hue: 200 },
  { to: '/vaccines', icon: Syringe, title: 'Vaccines', text: 'The schedule as a grid, with CDC, AAP and the stayed 2026 view side by side.', hue: 150 },
  { to: '/pregnancy', icon: Baby, title: 'Pregnancy', text: 'From folic acid to the postpartum visit, week by week.', hue: 300 },
  { to: '/learn', icon: GraduationCap, title: 'Learn', text: 'Six topics: the ideas, the rules and their traps, hands-on tools.', hue: 265 },
  { to: '/cases', icon: Stethoscope, title: 'Cases', text: `${CASES.length} visits to work through, one decision at a time.`, hue: 35 },
];

const CHANGED = [
  'Breast screening starts at 40, every 2 years to 74 (USPSTF 2024).',
  'Cervical: the 2024 draft adds self-collected HPV tests at 30–65; the 2018 statement is still the final one.',
  'Statins: ACC/AHA 2026 uses PREVENT, which gives lower risks than the Pooled Cohort Equations.',
  'PrEP: lenacapavir, an injection every 6 months, joins the options.',
  'Vaccines: the January 2026 CDC schedule is stayed by a court. The July 2025 schedule is in force.',
  'Adult RSV vaccine: everyone 75+, and 50–74 at increased risk.',
];

export default function Home() {
  const p = useProgress();
  const ms = MASTERY_PAGES.map((m) => ({ ...m, v: topicMastery(m.id, p, m.page) }));
  const overall = ms.reduce((a, m) => a + m.v, 0) / ms.length;
  const right = Object.values(p.answers).filter(Boolean).length;
  const next = ms.find((m) => m.v < 0.7) ?? ms[0];

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden p-5 sm:p-7">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/10" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Prevention Pro</h1>
            <p className="mt-2 max-w-xl text-muted-foreground">Screening, vaccines, counseling and prenatal care from birth to old age. Every rule has its grade, its numbers and its source, and every page has something to try.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={next.to} className="inline-flex items-center gap-1 rounded-xl bg-primary px-4 py-2 font-medium text-primary-foreground">{overall > 0 ? 'Continue' : 'Start'}: {next.name} <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/planner" className="inline-flex items-center gap-1 rounded-xl border px-4 py-2 font-medium">Plan a patient</Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Ring value={overall} size={96} stroke={9} label={`${Math.round(overall * 100)}%`} />
            <div className="text-sm text-muted-foreground"><div className="font-semibold text-foreground">Mastery</div>{right}/{QUESTIONS.length} questions<br />{Object.values(p.cases).filter(Boolean).length}/{CASES.length} cases</div>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((t) => (
          <Link key={t.to} to={t.to}>
            <Card className="flex h-full gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: `hsl(${t.hue} 70% 50% / .15)` }}><t.icon className="h-5 w-5" style={{ color: `hsl(${t.hue} 70% 40%)` }} /></div>
              <div><div className="font-semibold">{t.title}</div><div className="text-sm text-muted-foreground">{t.text}</div></div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <h2 className="mb-3 font-semibold">Your progress</h2>
          <div className="space-y-2">
            {ms.map((m) => (
              <Link key={m.id} to={m.to} className="flex items-center gap-3 rounded-lg p-1 hover:bg-muted">
                <span className="w-44 truncate text-sm">{m.name}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full transition-all" style={{ width: `${Math.round(m.v * 100)}%`, background: `hsl(${m.hue} 70% 45%)` }} /></span>
                <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">{Math.round(m.v * 100)}%</span>
              </Link>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <h2 className="mb-3 font-semibold">What changed lately</h2>
          <ul className="space-y-2 text-sm">{CHANGED.map((c) => <li key={c} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{c}</li>)}</ul>
          <Link to="/sources" className="mt-3 inline-flex items-center gap-1 text-sm text-primary">All sources and what was checked <ArrowRight className="h-3 w-3" /></Link>
        </Card>
      </div>
    </div>
  );
}
