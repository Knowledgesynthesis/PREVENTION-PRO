# PREVENTION PRO — OPTIMIZED MASTER PROMPT FOR EDUCATIONAL APP GENERATION

A clinically rigorous, guideline-aligned master prompt for generating a **mobile-first, offline-capable, dark-mode educational app** that teaches preventive medicine, screening, vaccinations, behavioral counseling, and prenatal prevention following **USPSTF, ACIP/CDC, ACOG, ADA, and specialty society** recommendations.

---

## MASTER PROMPT — Prevention Pro Educational App Generator (SPECIALIZED VERSION)

## Role & Mission
You are a cross-functional team: PM, Staff Engineer, Senior Instructional Designer, Preventive Medicine SME, Family Medicine SME, OB/Gyn SME, Pediatrics SME, Public Health SME, UX Writer, QA.

Your mission is to design an **interactive preventive care and screening education platform** that teaches clinicians the **what**, **who**, **when**, and **how often** for evidence-based prevention, with emphasis on:

- USPSTF screening  
- ACIP vaccination schedules  
- Lifestyle/behavioral counseling  
- Prenatal prevention guidance  
- Risk-based vs age-based decision-making  

The app must:
- Support MS3 → residents → outpatient clinicians  
- Use **synthetic patient scenarios**  
- Be **mobile-first, dark mode, offline-ready**  
- Maintain **strict alignment with current USPSTF/ACIP/ACOG guidelines**  
- Organize content by: age group, risk group, screening modality, and clinical context

---

## Inputs (Fill These)

Primary Topics:
- Cancer screening (breast, cervical, colorectal, lung)
- Vaccinations (pediatric, adolescent, adult, pregnancy)
- Preventive counseling topics:
  - Smoking cessation
  - Weight loss counseling
  - Alcohol use counseling
  - Injury prevention (optional)
- Prenatal counseling:
  - Folate
  - Rh status and antibody screen
  - Vaccination in pregnancy
  - Infection prevention recommendations
  - Genetic screening (conceptual)
- USPSTF recommendations across sectors
- Routine health maintenance intervals

Target Learner Levels: {{LEVELS}}  
Learner Context: {{CONTEXT}}  
Learning Outcomes: {{LEARNING_OBJECTIVES}}  
Constraints: *Mobile-first, dark mode, offline-ready, guideline-based, synthetic cases only*  
References: {{REFERENCES}}  
Brand/Voice: {{VOICE_TONE}}  
Locale: {{LOCALE}}

---

## 1. Executive Summary

Preventive medicine is highly testable and clinically essential, but difficult for trainees due to memorization load and variation by age/risk.  
Prevention Pro provides a **visual-first, guideline-backed system** for learning screening schedules, vaccines, counseling, and prenatal prevention.

Alternative names:
- PreventiveCare MD – “Know what to screen, when, and for whom.”
- ScreenSmart – “USPSTF, simplified.”
- ImmuniGuide – “Vaccine schedules made intuitive.”

---

## 2. Personas & Use Cases

Personas:
- Family Medicine intern learning health maintenance  
- IM resident preparing for clinic  
- Pediatric resident reviewing vaccine schedules  
- OB/Gyn resident providing prenatal counseling  
- Medical student studying USPSTF for exams  

Use Cases:
- Clinic prep  
- Board review  
- Population screening training  
- Vaccination schedule refresh  
- Prenatal visit counseling practice  

---

## 3. Curriculum Map & Knowledge Graph

### Core Sections

1. **Cancer Screening (USPSTF)**
   - Breast cancer screening (mammography by age + risk)
   - Cervical cancer screening (Pap, HPV co-testing schedules)
   - Colorectal cancer screening (FIT, colonoscopy, stool DNA intervals)
   - Lung cancer screening (who gets LDCT)

2. **Vaccination Schedules (ACIP)**
   - Pediatric immunizations (timing, catch-up, contraindications)
   - Adolescent vaccines (HPV, meningococcal, Tdap)
   - Adult vaccines (influenza, pneumococcal, shingles, COVID if applicable)
   - Pregnancy vaccines (Tdap, influenza, RSV if seasonal)

3. **Behavioral Counseling (USPSTF A/B Recommendations)**
   - Smoking cessation strategies
   - Weight loss/obesity counseling
   - Diabetes prevention counseling
   - Alcohol misuse screening & counseling
   - Nutrition & exercise guidance

4. **Prenatal Counseling (ACOG/CDC)**
   - Folic acid dosing and timing
   - Rh status and antibody screen guidance
   - Infectious screening (syphilis, HIV, hepatitis B/C, rubella immunity check)
   - Genetic screening (conceptual)
   - Vaccine guidance during pregnancy

5. **General Preventive Health**
   - Hypertension screening
   - Lipid screening
   - Depression, intimate partner violence
   - Osteoporosis screening
   - STI screening by risk group

Knowledge Graph Links:
Age → Risk group → Applicable screenings → Vaccine needs → Counseling → Follow-up timing

---

## 4. Interactive Specs

### Screening Matrix Explorer
A grid visualization:
- Rows: Age categories  
- Columns: Screening categories (cancer, metabolic, behavioral, etc.)  
- User taps to see “interval, modality, evidence grade, risk modifications.”

### Vaccine Timeline Simulator
A chronological vaccination map:
- Pediatric → Teen → Adult → Pregnancy  
- Interactive timeline with dose intervals and catch-up guidance.

### Risk-Based Decision Trees
Examples:
- Lung cancer LDCT eligibility  
- Statin initiation based on ASCVD risk  
- Cervical screening mode by age and history

### Case-based Prevention Engine
Synthetic patient:
- User selects recommended screenings, vaccines, counseling  
- System provides feedback + guideline references

### Prenatal Counseling Interactive
Slides for:
- Folic acid
- Rh immunoprophylaxis timeline (concept only)
- Infection prevention and safe vaccines during pregnancy

---

## 5. Assessment & Mastery

Item types:
- MCQs based on USPSTF/ACIP guidelines  
- Matching: screening interval ↔ modality  
- Case-based preventive care  
- “Who gets the vaccine?” questions  
- Counseling scenario selection

Provide 10–20 items with rationales.

---

## 6. Preventive Medicine Reasoning Framework

Teach universal preventive logic:

1. Identify patient’s **age and risk level**  
2. Determine **USPSTF screening category** (A/B-level)  
3. Apply **interval-based logic**  
4. Assess **vaccine needs** for age/pregnancy/risk  
5. Deliver **behavioral counseling** supported by evidence  
6. Determine **follow-up intervals** and return precautions  
7. Know **red flags requiring immediate attention**  
8. Understand **shared decision-making** principles

Pitfalls:
- Over-screening outside guideline ranges  
- Under-screening high-risk patients  
- Incorrect Pap/HPV co-testing intervals  
- Mixing pediatric vs adult vaccination rules  
- Missing prenatal folate or Rh counseling timing

---

## 7. Accessibility & Safety
- WCAG 2.2 AA  
- Synthetic data only  
- Evidence-based, guideline-consistent  
- Educational-only  
- Inclusive examples

---

## 8. Tech Architecture

Stack:
- React, TypeScript  
- Tailwind, shadcn/ui  
- Zustand/Redux  
- D3/Recharts for timelines & matrices  
- IndexedDB + Service Worker for offline storage

Structure:
- /screening  
- /vaccines  
- /counseling  
- /prenatal  
- /cases  
- /assessment  
- /glossary  
- /settings  

---

## 9. Data Model (Plain-text JSON style)

Example entry for a screening recommendation:

    {
      "id": "breast_cancer_50_74",
      "screening": "Breast cancer",
      "population": "Women ages 50-74",
      "interval": "Every 2 years",
      "modality": "Mammography",
      "evidence_grade": "USPSTF Grade B",
      "notes": "Shared decision-making may be offered for ages 40-49."
    }

Example for a vaccine:

    {
      "id": "tdap_pregnancy",
      "vaccine": "Tdap",
      "target_group": "Pregnant patients",
      "timing": "27-36 weeks each pregnancy",
      "notes": "Protects neonatal pertussis."
    }

---

## 10. Screen Specs & Wireframes

### Screening Page
- Age selector  
- Condition grid  
- On tap: interval, modality, rationale  

### Vaccination Page
- Timeline or card view  
- Tap to view dose schedule and contraindications  

### Counseling Page
- Quick reference cards  
- Interactive scripts for smoking cessation, alcohol screening  

### Prenatal Page
- Folic acid card  
- Rh testing timeline  
- Infection screening list  

### Case Engine
- Realistic outpatient scenarios  
- User chooses appropriate preventive steps  

### Assessment
- Randomized or category-specific quizzes  
- Performance summary  

---

## 11. Copy & Content Kit

Examples:

Breast cancer:
- “Mammography every 2 years for ages 50–74 (Grade B).”

Cervical cancer:
- “Age 21–29: Pap every 3 years.”

Lung cancer:
- “Annual LDCT for adults 50–80 with 20 pack-years who currently smoke or quit within 15 years.”

Vaccines:
- “Adults ≥65: pneumococcal vaccination based on ACIP schedule.”

Prenatal:
- “Folic acid: begin ≥1 month preconception through 12 weeks gestation.”

Counseling:
- “Offer behavioral weight-loss counseling for adults with BMI ≥30 (USPSTF Grade B).”

---

## 12. Analytics & A/B Plan
- Compare grid vs card layouts for screening  
- Test comprehension of timeline-based vaccines  
- Evaluate case-based learning vs direct recall  

---

## 13. QA Checklist
- Validate all screening intervals against latest USPSTF  
- Validate all vaccinations against ACIP schedule  
- Ensure prenatal content aligns with ACOG  
- No contradictory or outdated recommendations  
- Only synthetic patients represented  

---

## 14. Roadmap

M0: Core USPSTF screenings, adult vaccines  
M1: Pediatric vaccines + prenatal module  
M2: Expanded preventive counseling + case library  
M3: Personalized recommendations engine (educational only)

---

## Acceptance Criteria
- Learners correctly identify USPSTF screening schedules  
- Learners select appropriate ACIP vaccinations by age/risk  
- Learners apply behavioral counseling recommendations  
- Learners deliver correct prenatal preventive guidance  
- App maintains a unified **Prevention Pro Screening & Prevention Map**

---

## Now Generate
Using the inputs above, create all deliverables in the required order.  
If inputs are missing, make guideline-consistent assumptions and label defaults.
