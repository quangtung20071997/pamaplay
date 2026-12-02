import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PlayerRole, PuzzleOption } from '../../../../core/models';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';
import { Lane } from '../../race-session';

@Component({
  selector: 'app-player-zone',
  imports: [VisualRendererComponent],
  templateUrl: './player-zone.component.html',
  styleUrl: './player-zone.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerZoneComponent {
  readonly role = input.required<PlayerRole>();
  readonly lane = input.required<Lane>();
  readonly name = input.required<string>();
  readonly avatar = input.required<string>();
  readonly optionSelected = output<{ questionId: string; optionId: string }>();
  readonly hintRequested = output();

  select(option: PuzzleOption): void {
    this.optionSelected.emit({ questionId: this.lane().question.id, optionId: option.id });
  }

  touchEnd(event: PointerEvent, option: PuzzleOption): void {
    if (event.pointerType !== 'touch') return;
    const button = event.currentTarget as HTMLElement;
    if (button.contains(document.elementFromPoint(event.clientX, event.clientY)))
      this.select(option);
  }

  click(event: MouseEvent, option: PuzzleOption): void {
    if ((event as PointerEvent).pointerType !== 'touch') this.select(option);
  }
}
