import { PlayerRole } from '../../core/models';
import { RaceSession, raceRules } from './race-session';

function start() {
  const session = new RaceSession(6);
  session.ready('child', 0);
  session.ready('parent', 0);
  session.tick(3000);
  return session;
}

function answer(session: RaceSession, role: PlayerRole, right: boolean, time: number) {
  session.tick(time);
  const q = session.lanes()[role].question;
  const choice = q.options.find((option) => (option.id === q.correctOptionId) === right)!;
  return session.answer(role, q.id, choice.id, time);
}

describe('Một ván gia đình', () => {
  it('waits for both roles and pauses the countdown when interrupted', () => {
    const session = new RaceSession(5);
    session.ready('parent', 0);
    session.tick(9999);
    expect(session.phase()).toBe('ready');
    session.ready('child', 10000);
    session.pause('break', 11000);
    session.tick(60000);
    expect(session.countdown()).toBe(2);
    session.resume(60000);
    session.tick(62000);
    expect(session.phase()).toBe('playing');
    expect(session.secondsLeft()).toBe(180);
  });

  it('keeps simultaneous lanes independent and discards duplicate or stale taps', () => {
    const session = start();
    const q = session.lanes().child.question;
    expect(answer(session, 'child', true, 3000)).toBe('correct');
    expect(answer(session, 'child', true, 3010)).toBeNull();
    expect(answer(session, 'parent', true, 3010)).toBe('correct');
    session.tick(3600);
    expect(session.answer('child', q.id, q.correctOptionId, 3600)).toBeNull();
    expect(session.lanes().child.correct).toBe(1);
    expect(session.lanes().parent.correct).toBe(1);
  });

  it('unlocks the hint after two misses, freezes both lanes and records usage once per question', () => {
    const session = start();
    const q = session.lanes().child.question;
    answer(session, 'child', false, 3500);
    expect(session.canHint()).toBe(false);
    answer(session, 'child', false, 4000);
    session.hint(4500);
    const remaining = session.secondsLeft();
    expect(answer(session, 'parent', true, 100000)).toBeNull();
    expect(session.secondsLeft()).toBe(remaining);
    expect(session.lanes().child.question).toBe(q);
    session.resume(100000);
    session.hint(100010);
    session.resume(100020);
    answer(session, 'child', true, 100100);
    expect(session.canHint()).toBe(false);
    session.tick(300000);
    expect(session.result()?.hintsUsed).toBe(1);
    expect(session.result()?.durationSeconds).toBe(180);
    expect(session.result()?.starsEarned).toBe(0);
  });

  for (const winner of ['child', 'parent'] as const) {
    it('accepts the first finish for ' + winner + ' when both lanes are at nine', () => {
      const session = start();
      const other = winner === 'child' ? 'parent' : 'child';
      for (let step = 0; step < 9; step++) {
        const now = 3000 + step * 500;
        answer(session, 'child', true, now);
        answer(session, 'parent', true, now);
      }
      expect(answer(session, winner, true, 7500)).toBe('correct');
      const result = session.result();
      expect(answer(session, other, true, 7500)).toBeNull();
      expect(session.result()).toBe(result);
      expect(result?.winner).toBe(winner);
      expect(session.lanes()[other].correct).toBe(9);
      expect(result?.starsEarned).toBe(5);
    });

    it('finishes once when ' + winner + ' reaches the goal and resets on replay', () => {
      const session = start();
      answer(session, winner === 'child' ? 'parent' : 'child', false, 3000);
      for (let step = 0; step < raceRules.steps; step++)
        answer(session, winner, true, 3000 + step * 500);
      const result = session.result()!;
      expect(result.winner).toBe(winner);
      expect(result.starsEarned).toBe(5);
      answer(session, winner, true, 9000);
      expect(session.result()).toBe(result);
      session.reset();
      expect(session.phase()).toBe('ready');
      expect(session.lanes().child.correct).toBe(0);
      expect(session.result()).toBeNull();
    });
  }

  it('compares progress at timeout, including a draw, and rejects late answers', () => {
    const session = start();
    answer(session, 'child', true, 3000);
    answer(session, 'parent', true, 3000);
    expect(answer(session, 'parent', true, 183000)).toBeNull();
    expect(session.result()?.winner).toBe('draw');
    expect(session.result()?.starsEarned).toBe(5);
    const solo = start();
    answer(solo, 'parent', true, 3000);
    solo.tick(183000);
    expect(solo.result()?.winner).toBe('parent');
    expect(solo.result()?.starsEarned).toBe(0);
  });
});

describe('Mức chơi của phụ huynh', () => {
  it('sets difficulty independently of the child and freezes the choice once ready', () => {
    const session = new RaceSession(7);
    const child = session.lanes().child;
    expect(session.parentLevel()).toBe(1);
    expect(session.lanes().parent.question.category).toBe('matching');
    session.selectParentLevel(3);
    expect(session.lanes().parent.question.difficultyLevel).toBe(3);
    expect(session.lanes().child).toBe(child);
    session.ready('parent', 0);
    session.selectParentLevel(2);
    expect(session.parentLevel()).toBe(3);
  });

  it('offers a fresh easy question of another family only after two misses and restores the normal level', () => {
    const session = new RaceSession(5, 3);
    session.ready('parent', 0);
    session.ready('child', 0);
    session.tick(3000);
    const child = session.lanes().child;
    const old = session.lanes().parent.question;
    answer(session, 'parent', false, 3200);
    session.swapParent(old.id, 3300);
    expect(session.lanes().parent.question).toBe(old);
    answer(session, 'parent', false, 3700);
    session.pause('break', 3800);
    session.swapParent(old.id, 3900);
    expect(session.lanes().parent.question).toBe(old);
    session.resume(5000);
    session.swapParent(old.id, 5010);
    const easy = session.lanes().parent.question;
    expect(easy.category).not.toBe(old.category);
    expect(easy.difficultyLevel).toBe(1);
    expect(session.lanes().parent.correct).toBe(0);
    expect(session.lanes().parent.wrong).toBe(2);
    expect(session.lanes().child).toBe(child);
    session.swapParent(old.id, 5020);
    expect(session.lanes().parent.question).toBe(easy);
    answer(session, 'parent', true, 5100);
    session.tick(5600);
    expect(session.lanes().parent.question.difficultyLevel).toBe(3);
    session.tick(200000);
    const stats = session.parentSummary()!.byKind;
    expect(stats.reduce((n, row) => n + row.shown, 0)).toBe(3);
    expect(stats.reduce((n, row) => n + row.answered, 0)).toBe(2);
    expect(stats.reduce((n, row) => n + row.swapped, 0)).toBe(1);
  });

  it('excludes the pause and previous feedback when measuring the first response', () => {
    const session = start();
    session.pause('break', 3200);
    session.resume(20000);
    answer(session, 'parent', true, 20300);
    session.tick(20800);
    answer(session, 'parent', true, 21500);
    session.tick(220000);
    const rows = session.parentSummary()!.byKind;
    expect(rows.find((k) => k.kind === 'matching')!.medianMs).toBe(500);
    expect(rows.find((k) => k.kind === 'logic_sequence')!.medianMs).toBe(700);
  });

  it('suggests an increase after two strong finishes and only changes level by choice', () => {
    const session = start();
    for (let round = 0; round < 2; round++) {
      if (round) {
        session.reset();
        session.ready('child', 0);
        session.ready('parent', 0);
        session.tick(3000);
      }
      answer(session, 'child', true, 3000);
      for (let i = 0; i < 10; i++) answer(session, 'parent', true, 3000 + i * 500);
      expect(session.parentSummary()!.suggested).toBe(round === 0 ? null : 2);
      expect(session.parentLevel()).toBe(1);
    }
    session.reset(2);
    expect(session.parentLevel()).toBe(2);
  });

  it('suggests an easier level after two different swaps', () => {
    const session = new RaceSession(6, 2);
    session.ready('parent', 0);
    session.ready('child', 0);
    session.tick(3000);
    for (let i = 0; i < 2; i++) {
      const time = 3200 + i * 1000;
      answer(session, 'parent', false, time);
      answer(session, 'parent', false, time + 500);
      session.swapParent(session.lanes().parent.question.id, time + 600);
    }
    session.tick(183000);
    expect(session.parentSummary()!.suggested).toBe(1);
    expect(session.parentLevel()).toBe(2);
  });
});
