
export enum NeuroProfile {
  DYSLEXIA = 'Dyslexia',
  ADHD = 'ADHD',
  AUTISM = 'Autism',
  GENERAL = 'General'
}

export interface StudentProfile {
  name: string;
  age: number;
  profile: NeuroProfile;
  interests: string[];
  preferredVoice: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  group: number;
  // d3-force simulation properties
  index?: number;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface MindMapLink {
  source: string | MindMapNode;
  target: string | MindMapNode;
  label?: string;
  index?: number;
}

export interface MindMapData {
  nodes: MindMapNode[];
  links: MindMapLink[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index
}

export interface AdaptationResult {
  originalText: string;
  simplifiedText: string;
  summary: string;
  gamifiedNarrative: string;
  mindMap: MindMapData;
  quiz: QuizQuestion[];
  audioBase64?: string; // For TTS
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: AdaptationResult | null;
}
