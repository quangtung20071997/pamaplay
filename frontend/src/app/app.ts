import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppHeaderComponent } from './shared/components/app-header/app-header.component';
import { OrientationGuardComponent } from './shared/components/orientation-guard/orientation-guard.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppHeaderComponent, OrientationGuardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
