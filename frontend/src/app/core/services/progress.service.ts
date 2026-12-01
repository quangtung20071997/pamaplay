import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MatchResultDto, PlayerProfileDto } from '../models';
import { ProgressRepository } from '../repositories/progress.repository';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly repository = inject(ProgressRepository);

  getProfile(): Observable<PlayerProfileDto> {
    return this.repository.getProfile();
  }

  updateProfileNames(childName: string, parentName: string): Observable<PlayerProfileDto> {
    return this.repository.updateProfileNames(childName, parentName);
  }

  getMatchHistory(): Observable<MatchResultDto[]> {
    return this.repository.getMatchHistory();
  }

  recordMatchResult(result: MatchResultDto): Observable<PlayerProfileDto> {
    return this.repository.recordMatchResult(result);
  }
}
