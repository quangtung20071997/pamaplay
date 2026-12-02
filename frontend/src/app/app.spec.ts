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
    (home.querySelectorAll('.age-options button')[1] as HTMLButtonElement).click();
    harness.detectChanges();
    expect(home.textContent).toContain('bé 6 tuổi');
    expect(localStorage.getItem('pamaplay.child-age')).toBe('6');
    await harness.navigateByUrl('/race');
    expect(harness.routeNativeElement?.textContent).toContain('Bố/Mẹ bên phải');
  });

  it('plays from the home page through a hint, a saved result, replay and a change of age', async () => {
    const harness = await RouterTestingHarness.create('/');
    (
      harness.routeNativeElement!.querySelectorAll('.age-options button')[1] as HTMLButtonElement
    ).click();
    harness.detectChanges();
    const race = await harness.navigateByUrl('/race', RaceGamePageComponent);
    const root = harness.routeNativeElement!;
    let now = performance.now();
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => now);
    try {
      const click = (selector: string) => {
        (root.querySelector(selector) as HTMLButtonElement).click();
        harness.detectChanges();
      };
      click('.ready-card:first-child button');
      click('.ready-card.parent button');
      const advance = (ms: number) => {
        now += ms;
        race.session.tick(now);
        harness.detectChanges();
      };
      advance(3000);
      const tap = (role: 'child' | 'parent', correct: boolean) => {
        const question = race.session.lanes()[role].question;
        const option = question.options.find(
          (o) => (o.id === question.correctOptionId) === correct,
        )!;
        click('button[aria-label="' + option.ariaLabel + '"]');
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
      (
        harness.routeNativeElement!.querySelector('.age-options button') as HTMLButtonElement
      ).click();
      const next = await harness.navigateByUrl('/race', RaceGamePageComponent);
      expect(next.session.lanes().child.question.difficultyLevel).toBe(1);
    } finally {
      clock.mockRestore();
    }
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
