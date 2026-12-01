import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly isMuted = signal<boolean>(false);

  toggleMute(): void {
    this.isMuted.update((muted) => !muted);
  }

  /** Implemented with lightweight Web Audio API tones in Phase 3. */
  playCorrect(): void {
    if (this.isMuted()) {
      return;
    }
  }

  playWrong(): void {
    if (this.isMuted()) {
      return;
    }
  }

  playVictory(): void {
    if (this.isMuted()) {
      return;
    }
  }
}
