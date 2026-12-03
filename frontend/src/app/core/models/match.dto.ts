import { PlayerRole } from './player.dto';
import type { FamilyGameId } from './game-library';

export type GameMode = MatchResultDto['mode'];
export type MatchWinner = PlayerRole | 'draw';

interface FamilyResult {
  id: string;
  hintsUsed: number;
  starsEarned: number;
  durationSeconds: number;
  playedAt: string;
}
export interface RaceResultDto extends FamilyResult {
  mode: 'split_screen_race';
  winner: MatchWinner;
  childScore: number;
  parentScore: number;
  childCorrectCount: number;
  childWrongCount: number;
  parentCorrectCount: number;
  parentWrongCount: number;
}
export interface CooperativeResultDto extends FamilyResult {
  mode: 'cooperative';
  gameId: FamilyGameId;
  outcome: 'completed';
  completedTasks: number;
}
export type MatchResultDto = RaceResultDto | CooperativeResultDto;
