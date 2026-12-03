import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { newId } from '../../core/engines/puzzle-tools';
import { childAges } from '../../core/models/child-age';
import { FamilyGameId, games } from '../../core/models/game-library';
import { CooperativeResultDto, PlayerRole } from '../../core/models';
import { AgePreferenceService } from '../../core/services/age-preference.service';
import { ProgressService } from '../../core/services/progress.service';
import { SoundService } from '../../core/services/sound.service';
import { ControlPickerComponent } from '../race-game/components/control-picker/control-picker.component';
import { PlayChoiceDirective } from '../../shared/play-choice.directive';
import {
  baskets,
  coverMiss,
  destination,
  FamilyBoard,
  fileItem,
  flip,
  missedPair,
  offer,
  pairBoard,
  sizeNames,
  tidyBoard,
} from './boards';

@Component({
  selector: 'app-family-game',
  imports: [RouterLink, ControlPickerComponent, PlayChoiceDirective],
  templateUrl: './family-game.page.html',
  styleUrl: './family-game.page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'handleKey($event)',
    '(document:visibilitychange)': 'visibilityChanged()',
    '(window:blur)': 'pause()',
  },
})
export class FamilyGamePage {
  readonly id = inject(ActivatedRoute).snapshot.data['game'] as FamilyGameId;
  readonly game = games[this.id];
  readonly age = toSignal(inject(AgePreferenceService).getSelectedAge(), { requireSync: true })()!;
  readonly level = signal(this.age);
  readonly keyboard = signal(window.matchMedia?.('(pointer: fine)').matches ?? false);
  readonly phase = signal<'lobby' | 'practice' | 'playing' | 'finished'>('lobby');
  readonly board = signal<FamilyBoard | null>(null);
  readonly overlay = signal<'pause' | 'help' | 'leave' | null>(null);
  readonly result = signal<CooperativeResultDto | null>(null);
  readonly saving = signal<'idle' | 'saving' | 'saved' | 'error'>('idle');
  readonly cursor = signal(0);
  readonly roles = ['child', 'parent'] as const;
  readonly sizeNames = sizeNames;
  readonly bins = computed(() => {
    const b = this.board();
    return b?.kind === 'tidy' ? baskets(b) : [];
  });
  readonly sampleBasket = computed(() => {
    const board = this.board();
    if (board?.kind !== 'tidy' || !board.active) return null;
    const current = destination(board.rule, board.active);
    return this.bins().find((bin) => bin.key !== current);
  });
  readonly live = computed(() => this.phase() === 'playing' || this.phase() === 'practice');
  readonly token = computed(() =>
    this.live() && !this.overlay() ? this.roundId + ':' + this.board()?.turn : null,
  );
  readonly instruction = computed(() => {
    const b = this.board();
    if (!b) return this.game.descriptions[this.level()]!;
    if (b.done === b.total) return 'Cả nhà đã hoàn thành!';
    if (b.kind === 'tidy') {
      if (b.newRule) return 'Bây giờ mình xếp theo kích thước. Đồ nhỏ về giỏ nhỏ.';
      if (b.errors) return 'Con xem lại hình trên giỏ rồi thử nhé.';
      return b.active
        ? 'Đến lượt bé chọn giỏ cho ' + b.active.name.toLowerCase() + '.'
        : 'Bố mẹ chọn một món trên kệ để đưa cho bé.';
    }
    if (b.peek) return 'Cùng xem các hình. Khi đã sẵn sàng, hãy úp thẻ.';
    if (missedPair(b)) return 'Hai hình khác nhau. Cả nhà nhớ vị trí rồi úp lại nhé.';
    if (b.picked.parent !== null) return 'Đến lượt bé tìm hình giống thẻ của bố mẹ.';
    if (b.picked.child !== null) return 'Bố mẹ tìm hình giống thẻ của bé nhé.';
    return 'Mỗi người chọn một thẻ ở bên mình.';
  });
  readonly hint = computed(() => {
    const b = this.board();
    if (b?.kind === 'pairs') return 'Hình vừa mở giống hình nào mình đã thấy ở bên kia?';
    if (b?.kind === 'tidy' && (b.rule === 'size' || b.rule === 'group-size'))
      return 'Con nhìn đồ to hay nhỏ, rồi chỉ vào giỏ có dấu cỡ giống vậy nhé.';
    return 'Con nhìn các hình trên giỏ xem, món đồ mình đang cầm thuộc về giỏ nào?';
  });
  readonly sound = inject(SoundService);
  readonly voiceUnavailable = signal(false);
  readonly canSpeak =
    typeof window.speechSynthesis !== 'undefined' &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  private readonly progress = inject(ProgressService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly surface = viewChild.required<ElementRef<HTMLElement>>('surface');
  private roundId = '';
  private started: number | null = null;
  private elapsed = 0;
  private hintedTurns = new Set<number>();
  private resolveLeave?: (decision: boolean) => void;
  private beforeLeave: 'help' | 'pause' | null = null;

  constructor() {
    effect(() => {
      if (this.sound.isMuted()) this.stopSpeech();
    });
    afterRenderEffect(() => {
      const modal = this.dialog().nativeElement;
      if (this.overlay()) {
        if (!modal.open) modal.showModal();
        modal.querySelector<HTMLElement>('[data-first]')?.focus();
      } else if (modal.open) {
        modal.close();
        if (document.activeElement === document.body) this.surface().nativeElement.focus();
      }
    });
    const orientation = window.matchMedia?.('(orientation: portrait)');
    const rotate = () => this.pause();
    orientation?.addEventListener('change', rotate);
    this.destroyRef.onDestroy(() => {
      orientation?.removeEventListener('change', rotate);
      this.stopSpeech();
      this.resolveLeave?.(false);
    });
  }
  adjust(delta: number): void {
    if (this.phase() !== 'lobby') return;
    this.level.set(childAges[Math.max(0, Math.min(4, childAges.indexOf(this.level()) + delta))]);
  }
  start(practice = false): void {
    if (this.overlay() || this.saving() === 'saving') return;
    this.stopSpeech();
    this.sound.unlock();
    this.roundId = newId();
    this.elapsed = 0;
    this.started = performance.now();
    this.hintedTurns.clear();
    const age = practice ? 3 : this.level();
    this.board.set(
      this.id === 'tidy'
        ? tidyBoard(age, Math.random, practice)
        : pairBoard(age, window.innerWidth < 850, Math.random, practice),
    );
    this.phase.set(practice ? 'practice' : 'playing');
    this.result.set(null);
    this.saving.set('idle');
    this.cursor.set(0);
  }
  lobby(): void {
    this.stopSpeech();
    this.board.set(null);
    this.phase.set('lobby');
    this.result.set(null);
    this.saving.set('idle');
  }
  choose(role: PlayerRole, slot: number, turn = this.token()): void {
    const b = this.board();
    if (!b || !turn || turn !== this.token() || document.hidden) return;
    let next: FamilyBoard;
    if (b.kind === 'pairs') next = flip(b, role, slot);
    else if (role === 'parent') next = offer(b, b.shelf[slot]?.id ?? -1);
    else next = fileItem(b, this.bins()[slot]?.key ?? '');
    if (next === b) return;
    this.board.set(next);
    if (next.errors > b.errors) this.sound.playWrong();
    if (next.done > b.done) this.sound.playCorrect();
    if (next.done === next.total) {
      this.stopClock();
      if (this.phase() === 'practice') return;
      this.phase.set('finished');
      this.sound.playVictory();
      this.result.set({
        id: this.roundId,
        mode: 'cooperative',
        gameId: this.id,
        outcome: 'completed',
        completedTasks: next.done,
        hintsUsed: this.hintedTurns.size,
        starsEarned: 5,
        durationSeconds: Math.round(this.elapsed / 1000),
        playedAt: new Date().toISOString(),
      });
      this.save();
    }
  }
  continueBoard(): void {
    const b = this.board();
    if (!b || this.overlay() || !this.live()) return;
    if (b.kind === 'pairs')
      this.board.set(b.peek ? { ...b, peek: false, turn: b.turn + 1 } : coverMiss(b));
    else if (b.newRule) this.board.set({ ...b, newRule: false });
  }
  showCards(): void {
    const b = this.board();
    if (b?.kind === 'pairs' && this.live() && !this.overlay())
      this.board.set({ ...b, peek: true, turn: b.turn + 1, picked: { child: null, parent: null } });
  }
  readonly missedPair = missedPair;
  help(): void {
    if (!this.live() || this.overlay()) return;
    this.hintedTurns.add(this.board()!.turn);
    this.stopClock();
    this.overlay.set('help');
  }
  pause(): void {
    if (this.live() && !this.overlay()) {
      this.stopClock();
      this.stopSpeech();
      this.overlay.set('pause');
    }
  }
  visibilityChanged(): void {
    if (document.hidden) this.pause();
  }
  resume(): void {
    if (document.hidden) return;
    if (this.overlay() === 'leave') {
      this.decideLeave(false);
      return;
    }
    this.overlay.set(null);
    if (this.live()) this.started = performance.now();
  }
  private stopClock(): void {
    if (this.started !== null) {
      this.elapsed += performance.now() - this.started;
      this.started = null;
    }
  }
  speak(): void {
    if (!this.canSpeak || this.sound.isMuted()) return;
    this.stopSpeech();
    const voice = new SpeechSynthesisUtterance(
      this.overlay() === 'help' ? this.hint() : this.instruction(),
    );
    voice.lang = 'vi-VN';
    this.voiceUnavailable.set(false);
    voice.onerror = (event) => {
      if (event.error !== 'interrupted' && event.error !== 'canceled')
        this.voiceUnavailable.set(true);
    };
    window.speechSynthesis.speak(voice);
  }
  private stopSpeech(): void {
    if (this.canSpeak) window.speechSynthesis.cancel();
  }
  handleKey(event: KeyboardEvent): void {
    if (
      event.key === 'Enter' &&
      event.repeat &&
      (this.overlay() ||
        (event.target instanceof HTMLElement &&
          this.surface().nativeElement.contains(event.target)))
    ) {
      event.preventDefault();
      return;
    }
    if (
      !this.live() ||
      this.overlay() ||
      !this.keyboard() ||
      document.hidden ||
      event.defaultPrevented ||
      event.isComposing ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    )
      return;
    const target = event.target;
    if (
      !(target instanceof HTMLElement) ||
      (target !== document.body && !this.surface().nativeElement.contains(target)) ||
      target.isContentEditable ||
      target.closest('input, textarea, select')
    )
      return;
    const b = this.board()!;
    if (b.kind === 'pairs' && (b.peek || missedPair(b))) return;
    if (b.kind === 'pairs' && b.total > 4) {
      const cols = 3;
      const offsets: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -cols,
        ArrowDown: cols,
      };
      if (event.key in offsets) {
        event.preventDefault();
        if (!event.repeat) this.cursor.update((i) => (i + offsets[event.key] + b.total) % b.total);
      } else if (
        event.key === 'Enter' &&
        (!target.closest('button,a,summary') || target.closest('[playChoice],[data-slot]'))
      ) {
        event.preventDefault();
        if (!event.repeat) this.choose('parent', this.cursor());
      }
    } else if (/^[1-4]$/.test(event.key)) {
      event.preventDefault();
      if (!event.repeat) this.choose('parent', Number(event.key) - 1);
    }
  }
  save(): void {
    const result = this.result();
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
  confirmLeave(): boolean | Promise<boolean> {
    if (this.saving() === 'saving') return false;
    if (!this.live() && this.saving() !== 'error') return true;
    if (this.overlay() !== 'leave')
      this.beforeLeave =
        this.overlay() === 'help' ? 'help' : this.overlay() === 'pause' ? 'pause' : null;
    this.resolveLeave?.(false);
    this.stopClock();
    this.stopSpeech();
    this.overlay.set('leave');
    return new Promise((resolve) => (this.resolveLeave = resolve));
  }
  decideLeave(yes: boolean): void {
    this.overlay.set(yes ? null : this.beforeLeave);
    if (!yes && this.live() && !this.overlay()) this.started = performance.now();
    this.resolveLeave?.(yes);
    this.resolveLeave = undefined;
  }
}
