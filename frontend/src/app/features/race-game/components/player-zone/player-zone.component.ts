import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { PlayerRole, PuzzleOption } from '../../../../core/models';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';
import { PlayChoiceDirective } from '../../../../shared/play-choice.directive';
import { Lane } from '../../race-session';

@Component({
  selector: 'app-player-zone',
  imports: [VisualRendererComponent, PlayChoiceDirective],
  templateUrl: './player-zone.component.html',
  styleUrl: './player-zone.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerZoneComponent {
  readonly role = input.required<PlayerRole>();
  readonly lane = input.required<Lane>();
  readonly name = input.required<string>();
  readonly avatar = input.required<string>();
  readonly keyboard = input.required<boolean>();
  readonly suspended = input.required<boolean>();
  readonly keyboardAnswers = computed(() => this.keyboard() && this.role() === 'parent');
  readonly optionSelected = output<{ questionId: string; optionId: string }>();
  readonly hintRequested = output();
  readonly swapRequested = output<string>();

  selectSlot(slot: number): void {
    const option = this.lane().question.options[slot];
    if (option) this.select(option);
  }

  select(option: PuzzleOption): void {
    if (this.suspended() || this.lane().feedback) return;
    this.optionSelected.emit({ questionId: this.lane().question.id, optionId: option.id });
  }
}
