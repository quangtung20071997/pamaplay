import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-orientation-guard',
  templateUrl: './orientation-guard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrientationGuardComponent {}
