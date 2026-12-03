import { computed, signal, WritableSignal } from '@angular/core';
import { ChildPatternGenerator } from '../../core/engines/child-pattern.generator';
import { ParentQuestionDeck } from '../../core/engines/parent-questions';
import { ParentLevel } from '../../core/models/parent-level';
import { ParentRound } from './parent-round';
import { newId } from '../../core/engines/puzzle-tools';
import { RaceResultDto, PlayerRole, PuzzleQuestion } from '../../core/models';
import { ChildAge, levelForAge } from '../../core/models/child-age';

export const raceRules = { steps: 10, durationMs: 180_000, stars: 5, feedbackMs: 420 };
type RacePhase = 'ready' | 'countdown' | 'playing' | 'finished';
export type PauseReason = 'hint' | 'break' | 'leave';
export interface Lane {
  ready: boolean;
  question: PuzzleQuestion;
  correct: number;
  wrong: number;
  streak: number;
  hintUsed: boolean;
  selected: string | null;
  feedback: 'correct' | 'wrong' | null;
  feedbackUntil: number;
}

function lane(question: PuzzleQuestion): Lane {
  return {
    ready: false,
    question,
    correct: 0,
    wrong: 0,
    streak: 0,
    hintUsed: false,
    selected: null,
    feedback: null,
    feedbackUntil: 0,
  };
}

export class RaceSession {
  private readonly childGenerator = new ChildPatternGenerator();
  private readonly parentGenerator = new ParentQuestionDeck();
  private parentRound = new ParentRound();
  readonly parentSummary = signal<ReturnType<ParentRound['summarize']> | null>(null);
  readonly parentLevel = signal<ParentLevel>(1);
  readonly lanes: WritableSignal<Record<PlayerRole, Lane>>;
  readonly phase = signal<RacePhase>('ready');
  readonly paused = signal<PauseReason | null>(null);
  readonly countdown = signal(3);
  readonly secondsLeft = signal(raceRules.durationMs / 1000);
  readonly result = signal<RaceResultDto | null>(null);
  readonly canHint = computed(() => this.lanes().child.streak >= 2);
  private age: ChildAge;
  private id = newId();
  private elapsed = 0;
  private countdownLeft = 3000;
  private lastTick = 0;
  private hints = 0;

  constructor(
    age: ChildAge,
    level: ParentLevel = 1,
    private previousStrong: ParentLevel | null = null,
    private opening = true,
  ) {
    this.age = age;
    this.parentLevel.set(level);
    this.parentGenerator.reset(this.opening && level === 1);
    this.lanes = signal(this.freshLanes());
  }

  private freshLanes(): Record<PlayerRole, Lane> {
    return {
      child: lane(this.childGenerator.generate(levelForAge(this.age))),
      parent: lane(this.parentGenerator.next(this.parentLevel())),
    };
  }

  selectParentLevel(level: ParentLevel): void {
    if (this.phase() !== 'ready' || this.lanes().parent.ready || this.parentLevel() === level)
      return;
    this.parentLevel.set(level);
    this.parentGenerator.reset(this.opening && level === 1);
    this.setLane('parent', lane(this.parentGenerator.next(level)));
  }

  reset(level: ParentLevel = this.parentLevel()): void {
    this.opening = false;
    this.parentLevel.set(level);
    this.parentGenerator.reset(false);
    this.parentRound = new ParentRound();
    this.parentSummary.set(null);
    this.id = newId();
    this.elapsed = 0;
    this.countdownLeft = 3000;
    this.hints = 0;
    this.countdown.set(3);
    this.secondsLeft.set(raceRules.durationMs / 1000);
    this.result.set(null);
    this.paused.set(null);
    this.lanes.set(this.freshLanes());
    this.phase.set('ready');
  }

  private setLane(role: PlayerRole, value: Lane): void {
    this.lanes.update((lanes) => ({ ...lanes, [role]: value }));
  }

  ready(role: PlayerRole, now: number): void {
    if (this.phase() !== 'ready') return;
    this.setLane(role, { ...this.lanes()[role], ready: true });
    if (this.lanes().child.ready && this.lanes().parent.ready) {
      this.lastTick = now;
      this.phase.set('countdown');
    }
  }

  tick(now: number): void {
    if (this.paused() || (this.phase() !== 'playing' && this.phase() !== 'countdown')) return;
    let delta = Math.max(0, now - this.lastTick);
    this.lastTick = now;
    const starting = this.phase() === 'countdown';
    if (starting) {
      this.countdownLeft -= delta;
      if (this.countdownLeft > 0) {
        this.countdown.set(Math.ceil(this.countdownLeft / 1000));
        return;
      }
      delta = -this.countdownLeft;
      this.phase.set('playing');
    }
    this.elapsed = Math.min(raceRules.durationMs, this.elapsed + delta);
    this.secondsLeft.set(Math.ceil((raceRules.durationMs - this.elapsed) / 1000));
    if (this.elapsed >= raceRules.durationMs) {
      this.finish();
      return;
    }
    if (starting) this.parentRound.show(this.lanes().parent.question, this.elapsed);
    for (const role of ['child', 'parent'] as const) {
      const current = this.lanes()[role];
      if (!current.feedback || this.elapsed < current.feedbackUntil) continue;
      let question = current.question;
      if (current.feedback === 'correct') {
        question =
          role === 'child'
            ? this.childGenerator.generate(levelForAge(this.age))
            : this.parentGenerator.next(this.parentLevel());
        if (role === 'parent') this.parentRound.show(question, this.elapsed);
      }
      this.setLane(role, { ...current, question, feedback: null, selected: null });
    }
  }

  answer(role: PlayerRole, questionId: string, optionId: string, now: number): Lane['feedback'] {
    this.tick(now);
    const current = this.lanes()[role];
    if (
      this.phase() !== 'playing' ||
      this.paused() ||
      current.feedback ||
      questionId !== current.question.id ||
      !current.question.options.some((option) => option.id === optionId)
    )
      return null;
    const correct = optionId === current.question.correctOptionId;
    const feedback = correct ? 'correct' : 'wrong';
    if (role === 'parent') this.parentRound.answer(correct, this.elapsed);
    const updated: Lane = {
      ...current,
      selected: optionId,
      feedback,
      feedbackUntil: this.elapsed + raceRules.feedbackMs,
      correct: current.correct + Number(correct),
      wrong: current.wrong + Number(!correct),
      streak: correct ? 0 : current.streak + 1,
      hintUsed: correct ? false : current.hintUsed,
    };
    this.setLane(role, updated);
    if (updated.correct >= raceRules.steps) this.finish();
    return feedback;
  }

  swapParent(questionId: string, now: number): void {
    this.tick(now);
    const current = this.lanes().parent;
    if (
      this.phase() !== 'playing' ||
      this.paused() ||
      current.streak < 2 ||
      current.question.id !== questionId
    )
      return;
    this.parentRound.swap();
    const question = this.parentGenerator.next(1);
    this.parentRound.show(question, this.elapsed);
    this.setLane('parent', {
      ...current,
      question,
      streak: 0,
      selected: null,
      feedback: null,
      feedbackUntil: 0,
    });
  }

  pause(reason: PauseReason, now: number): void {
    this.tick(now);
    if (!this.paused() && (this.phase() === 'playing' || this.phase() === 'countdown'))
      this.paused.set(reason);
  }

  hint(now: number): void {
    if (this.phase() !== 'playing' || this.paused() || !this.canHint()) return;
    this.pause('hint', now);
    if (this.paused() !== 'hint') return;
    const child = this.lanes().child;
    if (!child.hintUsed) {
      this.hints++;
      this.setLane('child', { ...child, hintUsed: true });
    }
  }

  resume(now: number): void {
    this.lastTick = now;
    this.paused.set(null);
  }

  private finish(): void {
    const { child, parent } = this.lanes();
    const bothPlayed = child.correct + child.wrong > 0 && parent.correct + parent.wrong > 0;
    const summary = this.parentRound.summarize(
      this.parentLevel(),
      parent.correct,
      child.correct,
      this.previousStrong,
    );
    this.parentSummary.set(summary);
    this.previousStrong = summary.strongLevel;
    this.phase.set('finished');
    this.result.set({
      id: this.id,
      mode: 'split_screen_race',
      winner:
        child.correct === parent.correct
          ? 'draw'
          : child.correct > parent.correct
            ? 'child'
            : 'parent',
      childScore: child.correct,
      parentScore: parent.correct,
      childCorrectCount: child.correct,
      childWrongCount: child.wrong,
      parentCorrectCount: parent.correct,
      parentWrongCount: parent.wrong,
      hintsUsed: this.hints,
      starsEarned: bothPlayed ? raceRules.stars : 0,
      durationSeconds: Math.round(this.elapsed / 1000),
      playedAt: new Date().toISOString(),
    });
  }
}
