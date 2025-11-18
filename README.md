# Prevention Pro

A comprehensive, mobile-first educational application for learning preventive medicine, screening guidelines, vaccination schedules, and behavioral counseling strategies.

## Overview

Prevention Pro is an interactive learning platform designed for medical students, residents, and outpatient clinicians. It provides evidence-based content aligned with USPSTF, ACIP/CDC, and ACOG guidelines.

## Features

### Core Modules

- **Cancer Screening** - USPSTF guidelines for breast, cervical, colorectal, and lung cancer screening
- **Vaccination Schedules** - ACIP/CDC immunization recommendations across all age groups
- **Behavioral Counseling** - Evidence-based strategies for smoking cessation, weight loss, alcohol counseling, and more
- **Prenatal Prevention** - ACOG prenatal screening, vaccination, and counseling guidelines
- **Case Studies** - Synthetic patient scenarios to practice preventive care decision-making
- **Assessment** - Interactive quizzes with detailed explanations and references

### Key Capabilities

- ✅ Mobile-first, responsive design
- ✅ Dark mode support with theme customization
- ✅ Offline-capable Progressive Web App (PWA)
- ✅ Progress tracking across all modules
- ✅ Evidence-graded recommendations
- ✅ Comprehensive glossary of preventive medicine terms
- ✅ Interactive case-based learning
- ✅ Customizable quiz system

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: Zustand with persistence
- **Routing**: React Router v6
- **Icons**: Lucide React
- **PWA**: Vite PWA Plugin with Workbox

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/prevention-pro.git
cd prevention-pro
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
prevention-pro/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── layout/          # Layout components
│   │   ├── screening/       # Screening-specific components
│   │   ├── vaccines/        # Vaccine-specific components
│   │   ├── counseling/      # Counseling components
│   │   ├── prenatal/        # Prenatal components
│   │   ├── cases/           # Case study components
│   │   └── assessment/      # Assessment components
│   ├── pages/               # Page components
│   ├── data/                # Guideline data files
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript type definitions
│   ├── lib/                 # Utility functions
│   ├── hooks/               # Custom React hooks
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── tsconfig.json            # TypeScript configuration
```

## Data Sources

All content is based on current evidence-based guidelines from:

- **USPSTF** (U.S. Preventive Services Task Force) - Screening recommendations
- **ACIP/CDC** (Advisory Committee on Immunization Practices) - Vaccination schedules
- **ACOG** (American College of Obstetricians and Gynecologists) - Prenatal guidelines

## Educational Use

This application is designed for **educational purposes only**. It should not replace:
- Clinical judgment
- Official guideline consultation
- Patient-specific care decisions
- Professional medical advice

## Features in Detail

### Screening Module
- Interactive category-based browsing (Cancer, Cardiovascular, Metabolic, Infectious, Behavioral)
- Evidence grade indicators (A, B, C, D, I)
- Age-specific recommendations
- Risk factor considerations

### Vaccines Module
- Age-categorized vaccine schedules (Pediatric, Adolescent, Adult, Pregnancy)
- Dose timing and intervals
- Contraindications and special populations
- ACIP references

### Counseling Module
- Evidence-based behavioral interventions
- Practical counseling approaches
- Resource links for patients
- Key talking points

### Prenatal Module
- Trimester-specific screening timeline
- Vaccination in pregnancy
- Prevention strategies (folic acid, aspirin, Rh immunoglobulin)
- Comprehensive laboratory screening

### Case Studies
- Synthetic patient scenarios
- Multiple-choice questions with explanations
- Learning points summary
- Progress tracking

### Assessment
- Customizable quizzes by category and difficulty
- Immediate feedback with explanations
- Performance tracking
- Evidence-based rationales

## Contributing

This is an educational project. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is for educational use.

## Acknowledgments

- USPSTF for screening guidelines
- CDC/ACIP for immunization schedules
- ACOG for prenatal care guidelines
- shadcn/ui for beautiful UI components
- The open-source community

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Disclaimer**: This application is an educational tool and should not be used as a substitute for professional medical judgment or official clinical guidelines. Always refer to the most current guidelines and use clinical judgment in patient care.
