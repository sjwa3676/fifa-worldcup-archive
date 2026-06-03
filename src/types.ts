export type TabId = 'home' | 'timeline' | 'future' | 'evolution' | 'archives-quiz';

export interface TournamentInfo {
  year: number;
  host: string;
  winner: string;
  runnerUp: string;
  topScorer: string;
  goals: number;
  matches: number;
  attendance: string;
  notableStory: string;
  formationIcon?: string;
  image: string;
}

export interface EraData {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  summaryPoints: string[];
  keyHighlightImage: string;
  tournaments: TournamentInfo[];
}

export interface TacticalEvolution {
  era: string;
  name: string;
  description: string;
  bestRepresentedBy: string;
  positions: { x: number; y: number; label: string }[]; // tactical grid placements [0-100]
  keyStats: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}
