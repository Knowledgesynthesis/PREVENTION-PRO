// Evidence grades
export type EvidenceGrade = 'A' | 'B' | 'C' | 'D' | 'I';

// Age groups
export type AgeGroup =
  | '0-1'
  | '1-4'
  | '5-11'
  | '12-17'
  | '18-39'
  | '40-49'
  | '50-64'
  | '65-74'
  | '75+';

// Screening categories
export type ScreeningCategory =
  | 'cancer'
  | 'cardiovascular'
  | 'metabolic'
  | 'infectious'
  | 'behavioral'
  | 'other';

// Screening recommendation
export interface Screening {
  id: string;
  name: string;
  category: ScreeningCategory;
  population: string;
  ageGroups: AgeGroup[];
  interval: string;
  modality: string;
  evidenceGrade: EvidenceGrade;
  notes?: string;
  riskFactors?: string[];
  contraindications?: string[];
  references?: string[];
}

// Vaccine information
export interface Vaccine {
  id: string;
  name: string;
  targetGroup: string;
  ageGroups: AgeGroup[];
  timing: string;
  doses: number;
  interval?: string;
  notes?: string;
  contraindications?: string[];
  specialPopulations?: {
    group: string;
    recommendation: string;
  }[];
  references?: string[];
}

// Counseling topic
export interface CounselingTopic {
  id: string;
  name: string;
  category: 'smoking' | 'alcohol' | 'diet' | 'exercise' | 'safety' | 'other';
  population: string;
  evidenceGrade: EvidenceGrade;
  keyPoints: string[];
  approach: string;
  resources?: string[];
  references?: string[];
}

// Prenatal counseling
export interface PrenatalGuidance {
  id: string;
  topic: string;
  timing: string;
  recommendation: string;
  rationale: string;
  evidenceGrade?: EvidenceGrade;
  notes?: string[];
  references?: string[];
}

// Case scenario
export interface CaseScenario {
  id: string;
  title: string;
  description: string;
  patientInfo: {
    age: number;
    sex: 'M' | 'F' | 'Other';
    medicalHistory: string[];
    socialHistory: string[];
    familyHistory: string[];
  };
  questions: CaseQuestion[];
  learningPoints: string[];
  references?: string[];
}

export interface CaseQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'screening' | 'vaccine' | 'counseling' | 'prenatal';
}

// Assessment question
export interface AssessmentQuestion {
  id: string;
  question: string;
  type: 'mcq' | 'matching' | 'case';
  category: 'screening' | 'vaccine' | 'counseling' | 'prenatal';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  options?: string[];
  correctAnswer: number | number[];
  explanation: string;
  references?: string[];
}

// User progress
export interface UserProgress {
  screeningsCompleted: string[];
  vaccinesCompleted: string[];
  counselingCompleted: string[];
  prenatalCompleted: string[];
  casesCompleted: string[];
  assessmentScores: {
    questionId: string;
    correct: boolean;
    timestamp: number;
  }[];
  lastAccessed: number;
}

// Theme
export type Theme = 'light' | 'dark' | 'system';

// App settings
export interface AppSettings {
  theme: Theme;
  notifications: boolean;
  offlineMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
  accessibilityMode: boolean;
}
