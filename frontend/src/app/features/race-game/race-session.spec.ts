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
