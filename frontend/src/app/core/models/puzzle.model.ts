import { PlayerRole } from './player.dto';

export type PuzzleCategory =
  | 'pattern'
  | 'counting'
  | 'matching'
  | 'classification'
  | 'logic_sequence'
  | 'mental_math'
  | 'odd_one_out'
  | 'comparison';

export type ShapeType = 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon';
export type VisualColor =
  'red' | 'blue' | 'yellow' | 'green' | 'purple' | 'orange' | 'pink' | 'teal';

export interface PuzzleVisualItem {
  kind: 'shape' | 'emoji' | 'text' | 'slot';
  shape?: ShapeType;
  color?: VisualColor;
  size?: 'sm' | 'md' | 'lg';
  rotation?: number;
  label?: string;
  count?: number;
}

export interface PuzzleOption {
  id: string;
  label?: string;
  visuals?: PuzzleVisualItem[];
  ariaLabel: string;
}

export interface PuzzleQuestion {
  id: string;
  role: PlayerRole;
  category: PuzzleCategory;
  promptText: string;
  promptVisuals: PuzzleVisualItem[];
  visualGroups?: PuzzleVisualItem[][];
  options: PuzzleOption[];
  correctOptionId: string;
  pedagogicalHint: string;
  difficultyLevel: number;
}
