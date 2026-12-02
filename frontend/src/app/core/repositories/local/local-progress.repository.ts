import { DestroyRef, inject, Injectable } from '@angular/core';
import { BehaviorSubject, defer, distinctUntilChanged, map, Observable } from 'rxjs';
import { newId } from '../../engines/puzzle-tools';
import { MatchResultDto, PlayerProfileDto } from '../../models';
import { ProgressRepository } from '../progress.repository';

const key = 'pamaplay.progress.v1';

interface FamilyProgress {
  profile: PlayerProfileDto;
  history: MatchResultDto[];
}

function emptyProgress(): FamilyProgress {
  const now = new Date().toISOString();
  return {
    profile: {
      id: newId(),
      childName: 'Bé',
      parentName: 'Bố/Mẹ',
      childAvatar: '🐣',
      parentAvatar: '🦁',
      totalStars: 0,
      createdAt: now,
      updatedAt: now,
    },
    history: [],
  };
}

function readProgress(): FamilyProgress | null {
  const raw = localStorage.getItem(key);
  if (raw === null) return null;
  const data = JSON.parse(raw) as FamilyProgress;
  if (
    !data?.profile?.id ||
    !Number.isFinite(data.profile.totalStars) ||
    !Array.isArray(data.history)
  ) {
    throw new Error('Không đọc được tiến độ đã lưu.');
  }
  return data;
}

@Injectable()
export class LocalProgressRepository extends ProgressRepository {
  private readonly state = new BehaviorSubject<FamilyProgress>(emptyProgress());

  constructor() {
    super();
    const refresh = () => {
      try {
        this.state.next(readProgress() ?? emptyProgress());
      } catch {
        /* A failed read must never overwrite the stored progress. */
      }
    };
    refresh();
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) refresh();
    };
    window.addEventListener('storage', onStorage);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('storage', onStorage));
  }

  override getProfile() {
    return this.state.pipe(
      map((value) => value.profile),
      distinctUntilChanged(),
    );
  }

  override getMatchHistory() {
    return this.state.pipe(
      map((value) => value.history),
      distinctUntilChanged(),
    );
  }

  private update(
    change: (current: FamilyProgress) => FamilyProgress,
  ): Observable<PlayerProfileDto> {
    return defer(async () => {
      const commit = () => {
        const current = readProgress() ?? this.state.value;
        const next = change(current);
        if (next !== current) localStorage.setItem(key, JSON.stringify(next));
        this.state.next(next);
        return next.profile;
      };
      return navigator.locks ? navigator.locks.request(key, commit) : commit();
    });
  }

  override updateProfileNames(childName: string, parentName: string) {
    return this.update((current) => ({
      ...current,
      profile: {
        ...current.profile,
        childName: childName.trim() || current.profile.childName,
        parentName: parentName.trim() || current.profile.parentName,
        updatedAt: new Date().toISOString(),
      },
    }));
  }

  override recordMatchResult(result: MatchResultDto) {
    return this.update((current) => {
      if (current.history.some((match) => match.id === result.id)) return current;
      return {
        profile: {
          ...current.profile,
          totalStars: current.profile.totalStars + result.starsEarned,
          updatedAt: new Date().toISOString(),
        },
        history: [result, ...current.history],
      };
    });
  }
}
