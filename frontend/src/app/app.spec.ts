import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { firstValueFrom } from 'rxjs';
import { RaceGamePageComponent } from './features/race-game/pages/race-game-page/race-game-page.component';
import { routes } from './app.routes';
import { AgePreferenceService } from './core/services/age-preference.service';
import { LocalProgressRepository } from './core/repositories/local/local-progress.repository';
import { ProgressRepository } from './core/repositories/progress.repository';
import { MatchResultDto } from './core/models';
import { FamilyGamePage } from './features/family-games/family-game.page';

const match: MatchResultDto = {
  id: 'c92d6584-2303-4aaa-bfb4-e7f110c36fb8',
  mode: 'split_screen_race',
  winner: 'child',
  childScore: 10,
  parentScore: 1,
  childCorrectCount: 10,
  childWrongCount: 2,
  parentCorrectCount: 1,
  parentWrongCount: 0,
  durationSeconds: 40,
  hintsUsed: 1,
  starsEarned: 5,
  playedAt: '2026-12-02T12:00:00Z',
};

describe('Gia đình mở PamaPlay', () => {
  beforeEach(() => {
    localStorage.clear();
    // jsdom does not implement the browser's modal dialog methods.
    HTMLDialogElement.prototype.showModal ??= function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close ??= function () {
      this.open = false;
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        LocalProgressRepository,
        { provide: ProgressRepository, useExisting: LocalProgressRepository },
      ],
    });
  });

  it('returns a direct race link to the home page until a valid age is selected', async () => {
    localStorage.setItem('pamaplay.child-age', '99');
    const harness = await RouterTestingHarness.create('/race');
    const home = harness.routeNativeElement!;
    expect(home.textContent).toContain('Bé mấy tuổi?');
    expect(home.querySelector('.start')?.hasAttribute('disabled')).toBe(true);
    home.querySelector<HTMLButtonElement>('[data-age="6"]')!.click();
    harness.detectChanges();
    expect(home.textContent).toContain('bé 6 tuổi');
    expect(localStorage.getItem('pamaplay.child-age')).toBe('6');
    await harness.navigateByUrl('/race');
    expect(harness.routeNativeElement?.textContent).toContain('Bố/Mẹ bên phải');
  });

  it('plays from the home page through a hint, a saved result, replay and a change of age', async () => {
    const harness = await RouterTestingHarness.create('/');
    (harness.routeNativeElement!.querySelector('[data-age="6"]') as HTMLButtonElement).click();
    harness.detectChanges();
    const race = await harness.navigateByUrl('/race', RaceGamePageComponent);
    const root = harness.routeNativeElement!;
    let now = Math.ceil(performance.now());
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => now);
    try {
      const click = (selector: string) => {
        (root.querySelector(selector) as HTMLButtonElement).click();
        harness.detectChanges();
      };
      click('.ready-card:first-child button');
      click('.ready-card.parent .ready-button');
      const advance = (ms: number) => {
        now += ms;
        race.session.tick(now);
        harness.detectChanges();
      };
      advance(3000);
      expect(race.session.phase()).toBe('playing');
      const tap = (role: 'child' | 'parent', correct: boolean) => {
        const question = race.session.lanes()[role].question;
        const option = question.options.find(
          (o) => (o.id === question.correctOptionId) === correct,
        )!;
        click(
          (role === 'parent' ? '.lane.adult ' : '.lane:not(.adult) ') +
            'button[aria-label="' +
            option.ariaLabel +
            '"]',
        );
      };
      tap('child', false);
      advance(500);
      tap('child', false);
      click('.hint');
      expect(root.querySelector('[role="dialog"]')?.textContent).toContain('Mình nhìn ba hình đầu');
      click('.dialog button');
      tap('parent', true);
      for (let step = 0; step < 10; step++) {
        advance(500);
        tap('child', true);
      }
      await harness.fixture.whenStable();
      harness.detectChanges();
      expect(root.textContent).toContain('Bé thắng rồi!');
      expect(root.textContent).toContain('+5 Sao');
      click('.actions button');
      expect(root.textContent).toContain('Bé bên trái');
      await harness.navigateByUrl('/');
      (harness.routeNativeElement!.querySelector('[data-age="5"]') as HTMLButtonElement).click();
      const next = await harness.navigateByUrl('/race', RaceGamePageComponent);
      expect(next.session.lanes().child.question.difficultyLevel).toBe(1);
    } finally {
      clock.mockRestore();
    }
  });

  it('lets parents choose and remember their own level and exchange a question from the parent lane', async () => {
    const harness = await RouterTestingHarness.create('/');
    await firstValueFrom(TestBed.inject(AgePreferenceService).setSelectedAge(5));
    const page = await harness.navigateByUrl('/race', RaceGamePageComponent);
    const root = harness.routeNativeElement!;
    let now = Math.ceil(performance.now());
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => now);
    const click = (selector: string) => {
      (root.querySelector(selector) as HTMLButtonElement).click();
      harness.detectChanges();
    };
    try {
      click('.level-picker button:nth-child(3)');
      expect(root.querySelector('.level-example')!.textContent).toContain('quả cam');
      click('.ready-card.parent .ready-button');
      click('.ready-card:first-child .ready-button');
      now += 3000;
      page.session.tick(now);
      harness.detectChanges();
      const child = page.session.lanes().child.question;
      const initial = page.session.lanes().parent.question;
      const wrong = initial.options.find((o) => o.id !== initial.correctOptionId)!;
      const selector = '.adult .answers button[aria-label="' + wrong.ariaLabel + '"]';
      click(selector);
      now += 500;
      page.session.tick(now);
      harness.detectChanges();
      click(selector);
      click('.adult .swap');
      expect(page.session.lanes().parent.question.difficultyLevel).toBe(1);
      expect(page.session.lanes().child.question).toBe(child);
      now += 180000;
      page.session.tick(now);
      page.save();
      await harness.fixture.whenStable();
      harness.detectChanges();
      expect(root.querySelector('.round-stats')!.textContent).toContain('Thử thách');
      await harness.navigateByUrl('/');
      await firstValueFrom(TestBed.inject(AgePreferenceService).setSelectedAge(7));
      const next = await harness.navigateByUrl('/race', RaceGamePageComponent);
      expect(next.session.parentLevel()).toBe(3);
      expect(next.session.lanes().child.question.difficultyLevel).toBe(3);
    } finally {
      clock.mockRestore();
    }
  });

  it('routes each answer key to the displayed parent slot while the child has focus', async () => {
    const harness = await RouterTestingHarness.create('/');
    await firstValueFrom(TestBed.inject(AgePreferenceService).setSelectedAge(6));
    const race = await harness.navigateByUrl('/race', RaceGamePageComponent);
    const root = harness.routeNativeElement!;
    let now = performance.now();
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => now);
    const key = (target: HTMLElement, value: string, init: KeyboardEventInit = {}) =>
      target.dispatchEvent(
        new KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true, ...init }),
      );
    const click = (selector: string) => {
      root.querySelector<HTMLElement>(selector)!.click();
      harness.detectChanges();
    };
    const advance = (ms: number) => {
      now += ms;
      race.session.tick(now);
      harness.detectChanges();
    };
    try {
      key(document.body, '1');
      expect(race.session.lanes().parent.ready).toBe(false);
      click('app-control-picker button');
      key(document.body, '1');
      expect(race.session.lanes().parent.ready).toBe(true);
      click('.ready-card:first-child .ready-button');
      key(document.body, '4');
      advance(3000);
      const child = root.querySelector<HTMLButtonElement>('.lane:not(.adult) .answers button')!;
      child.focus();
      expect(root.querySelectorAll('.with-keys kbd')).toHaveLength(4);
      for (const init of [
        { repeat: true },
        { ctrlKey: true },
        { altKey: true },
        { metaKey: true },
        { isComposing: true },
      ]) {
        key(child, '1', init);
      }
      key(child, 'End', { code: 'Numpad1' });
      expect(race.session.lanes().parent.selected).toBeNull();
      for (let slot = 0; slot < 4; slot++) {
        const lane = race.session.lanes().parent;
        key(child, String(slot + 1), { code: 'Numpad' + (slot + 1) });
        expect(race.session.lanes().parent.selected).toBe(lane.question.options[slot].id);
        expect(race.session.lanes().child.selected).toBeNull();
        advance(500);
      }
      const outside = document.createElement('button');
      document.body.append(outside);
      try {
        key(outside, '2');
      } finally {
        outside.remove();
      }
      expect(race.session.lanes().parent.selected).toBeNull();

      click('.pause');
      const beforePause = race.session.lanes().parent;
      const resumeButton = root.querySelector<HTMLButtonElement>('.dialog [data-initial-focus]')!;
      const changeMode = root.querySelector<HTMLElement>('.change-controls summary')!;
      changeMode.focus();
      key(changeMode, 'Tab');
      expect(document.activeElement).toBe(resumeButton);
      key(resumeButton, 'Tab', { shiftKey: true });
      expect(document.activeElement).toBe(changeMode);
      key(document.body, '2');
      advance(5000);
      expect(race.session.lanes().parent).toBe(beforePause);
      click('.change-controls summary');
      click('.change-controls button:nth-of-type(2)');
      expect(race.session.paused()).toBe('break');
      click('.dialog [data-initial-focus]');
      key(child, '3');
      expect(race.session.lanes().parent.selected).toBeNull();
      expect(root.querySelectorAll('.answers kbd')).toHaveLength(0);
      click('.adult .answers button');
      expect(race.session.lanes().parent.selected).not.toBeNull();
    } finally {
      clock.mockRestore();
    }
  });

  it('opens both preschool games, saves only real rounds and preserves the older race history', async () => {
    const repo = TestBed.inject(LocalProgressRepository);
    await firstValueFrom(repo.recordMatchResult(match));
    const harness = await RouterTestingHarness.create('/');
    const root = () => harness.routeNativeElement!;
    const click = (selector: string) => {
      const el = root().querySelector<HTMLElement>(selector);
      expect(el, selector).toBeTruthy();
      el!.click();
      harness.detectChanges();
    };
    for (const [age, count] of [
      [5, 3],
      [7, 3],
      [4, 2],
      [3, 2],
    ]) {
      click('[data-age="' + age + '"]');
      expect(root().querySelectorAll('article a')).toHaveLength(count);
    }
    await harness.navigateByUrl('/race');
    expect(root().querySelector('[data-game="race"]')).toBeNull();
    const tidy = await harness.navigateByUrl('/don-nha', FamilyGamePage);
    tidy.start(true);
    harness.detectChanges();
    click('[data-offer]');
    click('[data-bin="⚽"]');
    expect(tidy.phase()).toBe('practice');
    expect(await firstValueFrom(repo.getMatchHistory())).toHaveLength(1);
    click('.sample-done .primary');
    for (let i = 0; i < 3; i++) {
      click('[data-offer]');
      const b = tidy.board()!;
      if (b.kind !== 'tidy') throw new Error('Wrong board');
      click('[data-bin="' + b.active!.icon + '"]');
    }
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(root().textContent).toContain('+5 Sao gia đình');
    tidy.save();
    await harness.navigateByUrl('/');
    expect(root().querySelector('[data-age="3"]')?.getAttribute('aria-pressed')).toBe('true');
    const pairs = await harness.navigateByUrl('/lat-the', FamilyGamePage);
    pairs.start();
    harness.detectChanges();
    click('.card-actions button');
    for (let i = 0; i < 2; i++) {
      const b = pairs.board()!;
      if (b.kind !== 'pairs') throw new Error('Wrong board');
      const j = b.cards.parent.findIndex((card) => card.icon === b.cards.child[i].icon);
      click('[data-role="child"][data-slot="' + i + '"]');
      if (i === 0) {
        pairs.pause();
        pairs.choose('parent', j);
        expect(pairs.board()!.done).toBe(0);
        pairs.resume();
      }
      click('[data-role="parent"][data-slot="' + j + '"]');
    }
    await harness.fixture.whenStable();
    const restored = TestBed.runInInjectionContext(() => new LocalProgressRepository());
    const history = await firstValueFrom(restored.getMatchHistory());
    expect(history.map((row) => (row.mode === 'cooperative' ? row.gameId : row.mode))).toEqual([
      'pairs',
      'tidy',
      'split_screen_race',
    ]);
    expect((await firstValueFrom(restored.getProfile())).totalStars).toBe(15);
  });

  it('restores selected age, wallet and history across new repository instances', async () => {
    const repo = TestBed.inject(LocalProgressRepository);
    await firstValueFrom(TestBed.inject(AgePreferenceService).setSelectedAge(7));
    await firstValueFrom(repo.recordMatchResult(match));
    const restored = TestBed.runInInjectionContext(() => new LocalProgressRepository());
    expect((await firstValueFrom(restored.getProfile())).totalStars).toBe(5);
    expect(await firstValueFrom(restored.getMatchHistory())).toEqual([match]);
    expect(await firstValueFrom(new AgePreferenceService().getSelectedAge())).toBe(7);
    await firstValueFrom(restored.recordMatchResult(match));
    expect((await firstValueFrom(restored.getProfile())).totalStars).toBe(5);
  });

  it('can retry the same result after storage failure without publishing an uncommitted balance', async () => {
    const repo = TestBed.inject(LocalProgressRepository);
    const failure = vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw Error('quota');
    });
    try {
      await expect(firstValueFrom(repo.recordMatchResult(match))).rejects.toThrow('quota');
      expect((await firstValueFrom(repo.getProfile())).totalStars).toBe(0);
      await firstValueFrom(repo.recordMatchResult(match));
      expect((await firstValueFrom(repo.getProfile())).totalStars).toBe(5);
    } finally {
      failure.mockRestore();
    }
  });
});
