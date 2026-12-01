import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../../../core/services/progress.service';
import { RewardService } from '../../../../core/services/reward.service';

@Component({
  selector: 'app-rewards-page',
  imports: [RouterLink],
  templateUrl: './rewards-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RewardsPageComponent {
  private readonly progressService = inject(ProgressService);
  private readonly rewardService = inject(RewardService);

  protected readonly profile = toSignal(this.progressService.getProfile());
  protected readonly rewards = toSignal(this.rewardService.getRewards(), { initialValue: [] });
}
