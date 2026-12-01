import { PlayerRole } from './player.dto';

export type GameMode = 'split_screen_race';
export type MatchWinner = PlayerRole | 'draw';

export interface MatchResultDto {
  id: string;
  mode: GameMode;
  winner: MatchWinner;
  childScore: number;
  parentScore: number;
  childCorrectCount: number;
  childWrongCount: number;
  parentCorrectCount: number;
  parentWrongCount: number;
  hintsUsed: number;
  starsEarned: number;
  durationSeconds: number;
  playedAt: string;
}
