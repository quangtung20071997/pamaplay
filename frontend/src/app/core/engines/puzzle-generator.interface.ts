import { PlayerRole, PuzzleCategory, PuzzleQuestion } from '../models';

/**
 * Pure TypeScript contract for procedural puzzle generators.
 * MUST NOT depend on any @angular/* APIs so engines remain framework-agnostic
 * and portable to ASP.NET Core / C# in future phases.
 */
export interface IPuzzleGenerator {
  readonly id: string;
  readonly name: string;
  readonly supportedRole: PlayerRole;
  readonly category: PuzzleCategory;
  generate(difficultyLevel?: number): PuzzleQuestion;
}
