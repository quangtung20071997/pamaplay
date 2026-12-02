import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { PlayerRole } from '../../../../core/models';
import { AgePreferenceService } from '../../../../core/services/age-preference.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { SoundService } from '../../../../core/services/sound.service';
import { OrientationGuardComponent } from '../../../../shared/components/orientation-guard/orientation-guard.component';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';
import { PlayerZoneComponent } from '../../components/player-zone/player-zone.component';
import { RaceTrackComponent } from '../../components/race-track/race-track.component';
import { raceRules, RaceSession } from '../../race-session';

@Component({
  selector: 'app-race-game-page',
  imports: [
    RaceTrackComponent,
    PlayerZoneComponent,
    RouterLink,
    OrientationGuardComponent,
    VisualRendererComponent,
  ],
  templateUrl: './race-game-page.component.html',
  styleUrl: './race-game-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RaceGamePageComponent {
  private readonly progress = inject(ProgressService);
  private readonly sounds = inject(SoundService);
  private readonly destroyRef = inject(DestroyRef);
  readonly age = toSignal(inject(AgePreferenceService).getSelectedAge(), { requireSync: true })()!;
  readonly session = new RaceSession(this.age);
  readonly profile = toSignal(this.progress.getProfile());
  readonly rules = raceRules;
  readonly roles = ['child', 'parent'] as const;
  readonly saving = signal<'idle' | 'saving' | 'saved' | 'error'>('idle');
  readonly leaving = signal(false);
  readonly portrait = signal(false);
  readonly clock = computed(() => {
    const seconds = this.session.secondsLeft();
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  });

  private resolveLeave?: (allow: boolean) => void;
  private readonly media = window.matchMedia?.('(max-width: 1024px) and (orientation: portrait)');

  constructor() {
    const visibility = () => {
      this.portrait.set(this.media?.matches ?? false);
      if (document.hidden || this.portrait()) this.session.pause('break', performance.now());
      this.checkResult();
    };
    visibility();
    this.media?.addEventListener('change', visibility);
    document.addEventListener('visibilitychange', visibility);
    const timer = window.setInterval(() => {
      this.session.tick(performance.now());
      this.checkResult();
    }, 100);
    this.destroyRef.onDestroy(() => {
      window.clearInterval(timer);
      this.media?.removeEventListener('change', visibility);
      document.removeEventListener('visibilitychange', visibility);
      this.resolveLeave?.(false);
    });
  }

  ready(role: PlayerRole): void {
    if (this.portrait() || document.hidden) return;
    this.sounds.unlock();
    this.session.ready(role, performance.now());
  }

  answer(role: PlayerRole, answer: { questionId: string; optionId: string }): void {
    const feedback = this.session.answer(
      role,
      answer.questionId,
      answer.optionId,
      performance.now(),
    );
    if (feedback === 'correct') this.sounds.playCorrect();
    if (feedback === 'wrong') this.sounds.playWrong();
    this.checkResult();
  }

  hint(): void {
    this.session.hint(performance.now());
  }
  resume(): void {
    if (!this.portrait() && !document.hidden) this.session.resume(performance.now());
  }

  private checkResult(): void {
    if (this.session.result() && this.saving() === 'idle') {
      this.sounds.playVictory();
      this.save();
    }
  }

  save(): void {
    const result = this.session.result();
    if (!result || this.saving() === 'saved' || this.saving() === 'saving') return;
    this.saving.set('saving');
    this.progress
      .recordMatchResult(result)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.saving.set('saved'),
        error: () => this.saving.set('error'),
      });
  }

  replay(): void {
    if (this.saving() !== 'saved') return;
    this.session.reset();
    this.saving.set('idle');
  }

  confirmLeave(): boolean | Promise<boolean> {
    this.checkResult();
    if (this.saving() === 'saving') return false;
    if (this.session.phase() === 'ready' || this.saving() === 'saved') return true;
    this.session.pause('leave', performance.now());
    this.checkResult();
    if (this.saving() === 'saving') return false;
    this.resolveLeave?.(false);
    this.leaving.set(true);
    return new Promise((resolve) => {
      this.resolveLeave = resolve;
    });
  }

  decideLeave(allow: boolean): void {
    this.leaving.set(false);
    if (!allow && this.session.paused() === 'leave') this.resume();
    this.resolveLeave?.(allow);
    this.resolveLeave = undefined;
  }
}
