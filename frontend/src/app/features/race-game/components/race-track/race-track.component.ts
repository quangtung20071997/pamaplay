import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-race-track',
  templateUrl: './race-track.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RaceTrackComponent {
  readonly childName = input<string>('Bé Bi');
  readonly parentName = input<string>('Bố / Mẹ');
  readonly childAvatar = input<string>('🐣');
  readonly parentAvatar = input<string>('🦁');
  readonly childStep = input<number>(0);
  readonly parentStep = input<number>(0);
  readonly totalSteps = input<number>(10);

  protected readonly childPercent = computed(() => {
    const total = Math.max(1, this.totalSteps());
    return Math.min(100, Math.max(0, (this.childStep() / total) * 100));
  });

  protected readonly parentPercent = computed(() => {
    const total = Math.max(1, this.totalSteps());
    return Math.min(100, Math.max(0, (this.parentStep() / total) * 100));
  });
}
