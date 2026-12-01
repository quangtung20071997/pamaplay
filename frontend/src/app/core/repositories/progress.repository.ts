import { Observable } from 'rxjs';
import { MatchResultDto, PlayerProfileDto } from '../models';

export abstract class ProgressRepository {
  abstract getProfile(): Observable<PlayerProfileDto>;
  abstract updateProfileNames(childName: string, parentName: string): Observable<PlayerProfileDto>;
  abstract getMatchHistory(): Observable<MatchResultDto[]>;
  abstract recordMatchResult(result: MatchResultDto): Observable<PlayerProfileDto>;
}
