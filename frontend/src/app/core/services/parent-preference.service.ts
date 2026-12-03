import { Injectable } from '@angular/core';
import { isParentLevel, ParentLevel } from '../models/parent-level';

interface Preferences {
  level: ParentLevel;
  lastStrong: ParentLevel | null;
  played: boolean;
}
const key = 'pamaplay.parent-preferences';

@Injectable({ providedIn: 'root' })
export class ParentPreferenceService {
  private state: Preferences = { level: 1, lastStrong: null, played: false };
  constructor() {
    try {
      const stored = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (isParentLevel(stored?.level))
        this.state = {
          level: stored.level,
          lastStrong: isParentLevel(stored.lastStrong) ? stored.lastStrong : null,
          played: stored.played === true,
        };
    } catch {
      /* Preferences can be kept for this visit when storage is unavailable. */
    }
  }

  get current(): Readonly<Preferences> {
    return this.state;
  }
  choose(level: ParentLevel): void {
    this.update({ ...this.state, level });
  }
  completed(lastStrong: ParentLevel | null): void {
    this.update({ ...this.state, played: true, lastStrong });
  }

  private update(value: Preferences): void {
    this.state = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* The in-memory selection still applies. */
    }
  }
}
