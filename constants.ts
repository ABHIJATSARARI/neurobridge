
import { NeuroProfile } from './types';
import { BookOpen, Activity, Zap, Layers } from 'lucide-react';

export const PROFILES = [
  {
    id: NeuroProfile.DYSLEXIA,
    label: "Dyslexia Support",
    description: "Focus on visual aids, simplified fonts, and text-to-speech.",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-700 border-blue-300"
  },
  {
    id: NeuroProfile.ADHD,
    label: "ADHD Focus",
    description: "Gamified content, short chunks, and high-stimulation audio.",
    icon: Zap,
    color: "bg-orange-100 text-orange-700 border-orange-300"
  },
  {
    id: NeuroProfile.AUTISM,
    label: "Autism Support",
    description: "Literal clear language, structured routines, and calming visuals.",
    icon: Layers,
    color: "bg-emerald-100 text-emerald-700 border-emerald-300"
  },
  {
    id: NeuroProfile.GENERAL,
    label: "General Learning",
    description: "Standard adaptive learning support.",
    icon: Activity,
    color: "bg-slate-100 text-slate-700 border-slate-300"
  }
];

export const VOICE_OPTIONS = [
  { id: 'Puck', label: 'Puck', description: 'Gentle & Reassuring' },
  { id: 'Charon', label: 'Charon', description: 'Deep & Steady' },
  { id: 'Kore', label: 'Kore', description: 'Crisp & Articulate' },
  { id: 'Fenrir', label: 'Fenrir', description: 'Energetic & Fast' },
  { id: 'Zephyr', label: 'Zephyr', description: 'Balanced & Friendly' },
];

/**
 * Mapping of NeuroProfiles to their recommended Gemini TTS voices.
 * - Dyslexia: Kore (Clear articulation helps with phonological processing)
 * - ADHD: Fenrir (Energetic tone helps maintain focus)
 * - Autism: Puck (Gentle tone reduces sensory overwhelm)
 * - General: Zephyr (Balanced and neutral)
 */
export const DEFAULT_VOICES: Record<NeuroProfile, string> = {
  [NeuroProfile.DYSLEXIA]: 'Kore',
  [NeuroProfile.ADHD]: 'Fenrir',
  [NeuroProfile.AUTISM]: 'Puck',
  [NeuroProfile.GENERAL]: 'Zephyr',
};

export const THEME_COLORS: Record<NeuroProfile, string> = {
  [NeuroProfile.DYSLEXIA]: 'blue',
  [NeuroProfile.ADHD]: 'orange',
  [NeuroProfile.AUTISM]: 'emerald',
  [NeuroProfile.GENERAL]: 'indigo',
};

export const MOCK_INITIAL_TEXT = "Photosynthesis is the process used by plants, algae and certain bacteria to harness energy from sunlight and turn it into chemical energy. Here, we describe the general principles of photosynthesis and highlight how scientists are studying this natural process to help develop clean fuels and sources of renewable energy.";
