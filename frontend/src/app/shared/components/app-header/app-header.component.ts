import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProgressService } from '../../../core/services/progress.service';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './app-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeaderComponent {
  private readonly progressService = inject(ProgressService);
  protected readonly soundService = inject(SoundService);

  protected readonly profile = toSignal(this.progressService.getProfile());
}
