import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { MatchResultDto, PlayerProfileDto } from '../../models';
import { ProgressRepository } from '../progress.repository';

function createUuid(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `00000000-0000-4000-8000-${Date.now().toString(16).padStart(12, '0')}`;
}

/**
 * MVP client-side implementation.
 * Phase 1 uses in-memory seed wrapped in Observable<T>;
 * Phase 4 will wire localStorage persistence directly inside this class
 * without changing any component or service consumer.
 */
@Injectable()
export class LocalProgressRepository extends ProgressRepository {
  private readonly nowIso = new Date().toISOString();

  private readonly profileSubject = new BehaviorSubject<PlayerProfileDto>({
    id: createUuid(),
    childName: 'Bé Bi',
    parentName: 'Bố / Mẹ',
    childAvatar: '🐣',
    parentAvatar: '🦁',
    totalStars: 25,
    createdAt: this.nowIso,
    updatedAt: this.nowIso,
  });

  private readonly historySubject = new BehaviorSubject<MatchResultDto[]>([]);

  override getProfile(): Observable<PlayerProfileDto> {
    return this.profileSubject.asObservable();
  }

  override updateProfileNames(childName: string, parentName: string): Observable<PlayerProfileDto> {
    const updated: PlayerProfileDto = {
      ...this.profileSubject.value,
      childName: childName.trim() || this.profileSubject.value.childName,
      parentName: parentName.trim() || this.profileSubject.value.parentName,
      updatedAt: new Date().toISOString(),
    };
    this.profileSubject.next(updated);
    return of(updated);
  }

  override getMatchHistory(): Observable<MatchResultDto[]> {
    return this.historySubject.asObservable();
  }

  override recordMatchResult(result: MatchResultDto): Observable<PlayerProfileDto> {
    this.historySubject.next([result, ...this.historySubject.value]);
    const current = this.profileSubject.value;
    const updated: PlayerProfileDto = {
      ...current,
      totalStars: current.totalStars + result.starsEarned,
      updatedAt: new Date().toISOString(),
    };
    this.profileSubject.next(updated);
    return of(updated);
  }
}
