import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LocalProgressRepository } from './core/repositories/local/local-progress.repository';
import { LocalRewardRepository } from './core/repositories/local/local-reward.repository';
import { ProgressRepository } from './core/repositories/progress.repository';
import { RewardRepository } from './core/repositories/reward.repository';
import { routes } from './app.routes';
import { RaceGamePageComponent } from './features/race-game/pages/race-game-page/race-game-page.component';

describe('PamaPlay Phase 1 Shell & Split-Screen Layout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, RaceGamePageComponent],
      providers: [
        provideRouter(routes),
        { provide: ProgressRepository, useClass: LocalProgressRepository },
        { provide: RewardRepository, useClass: LocalRewardRepository },
      ],
    }).compileComponents();
  });

  it('should create root app shell with Vietnamese header', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.textContent).toContain('PamaPlay');
    expect(compiled.textContent).toContain('Đua Logic');
    expect(compiled.textContent).toContain('Phần Thưởng');
  });

  it('should render split-screen race layout with child and parent zones', async () => {
    const fixture = TestBed.createComponent(RaceGamePageComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const childZone = compiled.querySelector('[aria-label="Khu vực của Con"]');
    const parentZone = compiled.querySelector('[aria-label="Khu vực của Bố Mẹ"]');

    expect(childZone).toBeTruthy();
    expect(parentZone).toBeTruthy();
    expect(compiled.textContent).toContain('Gợi ý cho Bố/Mẹ');
  });

  it('should toggle pedagogical hint when button is clicked', async () => {
    const fixture = TestBed.createComponent(RaceGamePageComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const buttons = Array.from(compiled.querySelectorAll('button'));
    const hintButton = buttons.find((btn) => btn.textContent?.includes('Gợi ý cho Bố/Mẹ'));
    expect(hintButton).toBeTruthy();

    hintButton!.click();
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Hình tròn xanh và hình vuông vàng đang đứng xen kẽ');
  });
});
