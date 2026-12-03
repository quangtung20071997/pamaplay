import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ParentPreferenceService } from '../../../../core/services/parent-preference.service';
import {
  levelExamples,
  levelNames,
  ParentLevel,
  parentLevels,
} from '../../../../core/models/parent-level';
import { PlayerRole } from '../../../../core/models';
import { AgePreferenceService } from '../../../../core/services/age-preference.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { SoundService } from '../../../../core/services/sound.service';
import { OrientationGuardComponent } from '../../../../shared/components/orientation-guard/orientation-guard.component';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';
import { PlayerZoneComponent } from '../../components/player-zone/player-zone.component';
import { RaceTrackComponent } from '../../components/race-track/race-track.component';
import { raceRules, RaceSession } from '../../race-session';
import { ControlPickerComponent } from '../../components/control-picker/control-picker.component';

@Component({
  selector: 'app-race-game-page',
  imports: [
    ControlPickerComponent,
    RaceTrackComponent,
    PlayerZoneComponent,
    RouterLink,
    OrientationGuardComponent,
    VisualRendererComponent,
  ],
  templateUrl: './race-game-page.component.html',
  styleUrl: './race-game-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'handleKey($event)' },
})
export class RaceGamePageComponent {
  private readonly progress = inject(ProgressService);
  private readonly sounds = inject(SoundService);
  private readonly destroyRef = inject(DestroyRef);
  readonly age = toSignal(inject(AgePreferenceService).getSelectedAge(), { requireSync: true })()!;
  private readonly preferences = inject(ParentPreferenceService);
  readonly session = new RaceSession(
    this.age,
    this.preferences.current.level,
    this.preferences.current.lastStrong,
    !this.preferences.current.played,
  );
  readonly levels = parentLevels;
  readonly levelNames = levelNames;
  readonly examples = levelExamples;

  chooseLevel(level: ParentLevel): void {
    this.session.selectParentLevel(level);
    this.preferences.choose(this.session.parentLevel());
  }

  swapParent(questionId: string): void {
    this.session.swapParent(questionId, performance.now());
    this.checkResult();
  }
  readonly profile = toSignal(this.progress.getProfile());
  readonly rules = raceRules;
  readonly roles = ['child', 'parent'] as const;
  readonly saving = signal<'idle' | 'saving' | 'saved' | 'error'>('idle');
  readonly leaving = signal(false);
  readonly portrait = signal(false);
  readonly keyboard = signal(false);
  readonly suggestKeyboard = window.matchMedia?.('(pointer: fine)').matches ?? false;
  readonly overlay = computed(() =>
    this.portrait() ? 'rotate' : this.leaving() ? 'leave' : this.session.paused(),
  );
  private readonly surface = viewChild.required<ElementRef<HTMLElement>>('surface');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly zones = viewChildren(PlayerZoneComponent);
  readonly clock = computed(() => {
    const seconds = this.session.secondsLeft();
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  });

  private resolveLeave?: (allow: boolean) => void;
  private readonly media = window.matchMedia?.('(max-width: 1024px) and (orientation: portrait)');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.overlay()) {
        if (!dialog.open) dialog.showModal();
        (dialog.querySelector<HTMLElement>('[data-initial-focus]') ?? dialog).focus();
      } else if (dialog.open) {
        dialog.close();
        if (document.activeElement === document.body) this.surface().nativeElement.focus();
      }
    });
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

  handleKey(event: KeyboardEvent): void {
    const target = event.target;
    if (event.defaultPrevented || !(target instanceof HTMLElement) || document.hidden) return;
    const surface = this.surface().nativeElement;
    if (event.repeat && event.key === 'Enter' && (surface.contains(target) || this.overlay())) {
      event.preventDefault();
      return;
    }
    if (
      !this.keyboard() ||
      this.overlay() ||
      event.repeat ||
      event.isComposing ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      (target !== document.body && !surface.contains(target)) ||
      target.isContentEditable ||
      target.closest('input, textarea, select, [role="textbox"]')
    )
      return;

    const phase = this.session.phase();
    const key = event.key.toLowerCase();
    if (phase === 'ready' && key === '1' && !this.session.lanes().parent.ready) {
      this.ready('parent');
    } else if (phase === 'playing') {
      const parent = this.zones().find((zone) => zone.role() === 'parent');
      if (!parent) return;
      if (/^[1-4]$/.test(key)) {
        parent.selectSlot(Number(key) - 1);
      } else if (key === 'g' && this.session.canHint()) {
        this.hint();
      } else if (key === 'd' && parent.lane().streak >= 2) {
        this.swapParent(parent.lane().question.id);
      } else return;
    } else return;
    event.preventDefault();
  }

  pause(): void {
    this.session.pause('break', performance.now());
    this.checkResult();
  }

  cancelDialog(event: Event): void {
    event.preventDefault();
    if (this.portrait()) return;
    if (this.leaving()) this.decideLeave(false);
    else this.resume();
  }

  cycleDialogFocus(event: Event): void {
    const dialog = this.dialog().nativeElement;
    const controls = Array.from(
      dialog.querySelectorAll<HTMLElement>('button:not(:disabled), summary'),
    ).filter((control) => control.tagName === 'SUMMARY' || !control.closest('details:not([open])'));
    const first = controls[0];
    const last = controls.at(-1);
    const reverse = (event as KeyboardEvent).shiftKey;
    if (!first || (reverse ? document.activeElement === first : document.activeElement === last)) {
      event.preventDefault();
      (reverse ? last : first)?.focus();
    }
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
        next: () => {
          this.preferences.completed(this.session.parentSummary()!.strongLevel);
          this.saving.set('saved');
        },
        error: () => this.saving.set('error'),
      });
  }

  replay(level: ParentLevel = this.session.parentLevel()): void {
    if (this.saving() !== 'saved') return;
    this.preferences.choose(level);
    this.session.reset(level);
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
