// Content integrity check, run before every build. Exits non-zero on any failure.
import { SOURCES } from '@/content/sources';
import { RECS, AVOID_LIST } from '@/content/recs';
import { QUESTIONS } from '@/content/questions';
import { CASES } from '@/content/cases';
import { CHILD_ROWS, ADULT_ROWS, CHILD_COLS, ADULT_COLS } from '@/content/vaccines';
import { PREG } from '@/content/pregnancy';
import { VISITS } from '@/content/wellchild';
import { TOPICS, AREAS } from '@/content/topics';
import { testMath, lungEligible, plan, rotaOk, rsvMab, boneTreat, hpvDoses, packYears, auditPositive, bpCategory, DEFAULT_PROFILE } from '@/lib/engine';

const errs: string[] = [];
const fail = (m: string) => errs.push(m);
const ids = new Set<string>();
for (const s of SOURCES) {
  if (ids.has(s.id)) fail(`duplicate source ${s.id}`);
  ids.add(s.id);
  if (!/^https:\/\//.test(s.url)) fail(`source ${s.id} url not https`);
}
const used = new Set<string>();
const refs = (where: string, list: string[] | undefined) => (list ?? []).forEach((id) => { used.add(id); if (!ids.has(id)) fail(`${where}: unknown source ${id}`); });

const recIds = new Set<string>();
for (const r of RECS) {
  if (recIds.has(r.id)) fail(`duplicate rec ${r.id}`);
  recIds.add(r.id);
  refs(`rec ${r.id}`, r.src);
  if (!r.src.length) fail(`rec ${r.id} has no source`);
  for (const b of r.bands ?? []) if (b.from > b.to) fail(`rec ${r.id} band ${b.from}>${b.to}`);
}
AVOID_LIST.forEach((a, i) => refs(`avoid ${i}`, a.src));

const qIds = new Set<string>();
for (const q of QUESTIONS) {
  if (qIds.has(q.id)) fail(`duplicate question ${q.id}`);
  qIds.add(q.id);
  refs(`question ${q.id}`, q.src);
  if (q.answer < 0 || q.answer >= q.choices.length) fail(`question ${q.id} answer out of range`);
  if (new Set(q.choices).size !== q.choices.length) fail(`question ${q.id} duplicate choices`);
  if (!AREAS[q.topic]) fail(`question ${q.id} unknown topic ${q.topic}`);
}
for (const c of CASES) {
  refs(`case ${c.id}`, c.src);
  if (!AREAS[c.topic]) fail(`case ${c.id} unknown topic`);
  c.steps.forEach((s, i) => { if (!s.choices.some((x) => x.correct)) fail(`case ${c.id} step ${i + 1} has no correct choice`); });
}
for (const [rows, cols, tag] of [[CHILD_ROWS, CHILD_COLS, 'child'], [ADULT_ROWS, ADULT_COLS, 'adult']] as const) {
  for (const r of rows) {
    refs(`${tag} vaccine ${r.id}`, r.src);
    for (const segs of [r.cdc, r.aap, r.stayed]) for (const s of segs ?? []) if (s.from < 0 || s.to >= cols.length || s.from > s.to) fail(`${tag} vaccine ${r.id} segment out of range`);
  }
}
for (const p of PREG) { refs(`pregnancy ${p.id}`, p.src); if (p.from > p.to) fail(`pregnancy ${p.id} range`); }
for (const v of VISITS) refs(`visit ${v.id}`, v.src);
for (const t of TOPICS) for (const k of t.tools) if (!['testmath', 'grades', 'lung', 'cervical', 'crc', 'bp', 'statin', 'glucose', 'prep', 'auditc', 'tobacco', 'bone', 'falls'].includes(k)) fail(`topic ${t.id} unknown tool ${k}`);

// Engine spot checks against hand-worked numbers
const eq = (name: string, got: unknown, want: unknown) => { if (JSON.stringify(got) !== JSON.stringify(want)) fail(`${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
const t = testMath(0.01, 0.9, 0.9);
eq('testMath tp/fp', [t.tp, t.fp], [9, 99]);
eq('ppv ≈ 8%', Math.round(t.ppv * 100), 8);
eq('packYears 1 ppd × 22 y', packYears(20, 22), 22);
eq('lung 58, 22 py, quit 18 y', lungEligible(58, 22, 'former', 18).ok, false);
eq('lung 58, 22 py, quit 10 y', lungEligible(58, 22, 'former', 10).ok, true);
eq('lung 49, 30 py current', lungEligible(49, 30, 'current', 0).ok, false);
eq('lung 80 current 20 py', lungEligible(80, 20, 'current', 0).ok, true);
eq('lung 81', lungEligible(81, 40, 'current', 0).ok, false);
eq('AUDIT-C F 3', auditPositive(3, 'F'), true);
eq('AUDIT-C M 3', auditPositive(3, 'M'), false);
eq('BP 128/79', bpCategory(128, 79), 'elevated');
eq('BP 130/70', bpCategory(130, 70), 'stage1');
eq('BP 118/82', bpCategory(118, 82), 'stage1');
eq('BP 142/85', bpCategory(142, 85), 'stage2');
eq('rota 15 wk first', rotaOk(15, true).ok, false);
eq('rota 14.5 wk first', rotaOk(14.5, true).ok, true);
eq('rota 5 wk', rotaOk(5, true).ok, false);
eq('rota 30 wk second', rotaOk(30, false).ok, true);
eq('rota 36 wk second', rotaOk(36, false).ok, false);
eq('rsv mother 20 d', rsvMab(1, 20, false, 4).give, false);
eq('rsv mother 10 d', rsvMab(1, 10, false, 4).give, true);
eq('rsv <5 kg dose', rsvMab(1, null, false, 4.9).dose.startsWith('Nirsevimab 50'), true);
eq('rsv ≥5 kg dose', rsvMab(3, null, false, 5).dose.startsWith('Nirsevimab 100'), true);
eq('rsv 10 mo healthy', rsvMab(10, null, false, 9).give, false);
eq('rsv 10 mo high risk', rsvMab(10, null, true, 9).give, true);
eq('hpv 14', hpvDoses(14, false).n, 2);
eq('hpv 15', hpvDoses(15, false).n, 3);
eq('hpv immuno 11', hpvDoses(11, true).n, 3);
eq('bone T -2.5', boneTreat(-2.5, false, 5, 1).treat, true);
eq('bone FRAX hip 3', boneTreat(-1.8, false, 10, 3).treat, true);
eq('bone FRAX major 20', boneTreat(-1.8, false, 20, 1).treat, true);
eq('bone low risk', boneTreat(-1.8, false, 10, 2).treat, false);
const pl = plan(DEFAULT_PROFILE);
if (!pl.length) fail('plan(DEFAULT_PROFILE) returned nothing');

// Planner scenarios
const P = (o: Partial<typeof DEFAULT_PROFILE>) => plan({ ...DEFAULT_PROFILE, ...o });
const has = (o: Partial<typeof DEFAULT_PROFILE>, id: string, level?: string) => { const v = P(o).find((x) => x.id === id); return level ? v?.v.level === level : !!v; };
eq('woman 42 breast', has({ age: 42, sex: 'F' }, 'breast', 'do'), true);
eq('man 42 no breast', has({ age: 42, sex: 'M' }, 'breast'), false);
eq('45 crc', has({ age: 45 }, 'crc', 'do'), true);
eq('19 F cervical not do', has({ age: 19, sex: 'F' }, 'cervical', 'do'), false);

const unused = [...ids].filter((i) => !used.has(i));
if (errs.length) {
  console.error(`Content check failed (${errs.length}):\n- ` + errs.join('\n- '));
  process.exit(1);
}
console.log(`Content check passed: ${SOURCES.length} sources (${unused.length} not cited in content), ${RECS.length} recs, ${QUESTIONS.length} questions, ${CASES.length} cases, ${PREG.length} pregnancy items, ${VISITS.length} visits.`);
