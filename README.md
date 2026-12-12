# Prevention Pro

An interactive site for learning and applying preventive care: screening, vaccines, counseling, pregnancy and well-child care, from birth to old age. Every rule carries its grade, its numbers and its source.

Live: https://prevention-pro-mocha.vercel.app

## What is in it

- **Planner**: enter a patient (age, sex, pregnancy, smoking, BMI, risks) and get what to do, what to decide together, what not to do, and the vaccines due, each with its source. Printable.
- **Lifespan map**: every screening and preventive rule on one age line, colored by USPSTF grade. Drag the age to see what applies.
- **Learn**: six topics (how screening works, cancer, heart and metabolism, infections, behavior and mental health, bone and aging). Each has the ideas to keep, hands-on tools, the rules with their traps, and a quiz.
- **13 tools**: test math icon array, grade explorer, lung pack-year calculator, cervical 2018 vs 2024 draft, colorectal intervals and family-history start age, BP zones, statin bands (USPSTF PCE vs ACC/AHA PREVENT), glucose labels, PrEP options, AUDIT-C, tobacco treatment, bone density and FRAX thresholds, STEADI falls.
- **Vaccines**: the childhood schedule as a grid with three views (CDC in force, AAP 2026, the stayed January 2026 schedule), the adult schedule, rules labs for HPV doses, rotavirus age limits and infant RSV antibody, and a timeline of the 2025–2026 policy changes.
- **Pregnancy**: a week-by-week timeline from planning to a year after birth.
- **Well-child care**: every Bright Futures visit with its screens, vaccines and guidance.
- **Practice**: 61 questions, 11 cases and flashcards, with mastery tracked on the device.
- **Sources**: about 140 sources, with notes on anything read only in summary.

## Currency

Checked against USPSTF, CDC, ACOG, AAP, ADA, ACC/AHA and AHA sources as of December 2026. The CDC schedule in force is the July 2025 schedule: a federal court stayed the January 2026 changes on March 16, 2026. USPSTF votes from November 2026 are not yet published; drafts are labeled as drafts.

## Develop

```bash
npm install
npm run dev      # local server
npm run check    # content integrity: every source id resolves, answers in range, engine spot checks
npm run build    # type check, content check, production build
```

Content lives in `src/content` (recommendations, vaccines, pregnancy, well-child, questions, cases, sources). Decision logic lives in `src/lib/engine.ts` and is spot-tested by `scripts/check-content.ts`, which runs before every build.

Stack: Vite, React 18, TypeScript, Tailwind, zustand, installable as a PWA. Deployed on Vercel from `main`.
