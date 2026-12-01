import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { PlayerRole, PuzzleOption, PuzzleQuestion } from '../../../../core/models';
import { VisualRendererComponent } from '../../../../shared/components/visual-renderer/visual-renderer.component';

@Component({
  selector: 'app-player-zone',
  imports: [VisualRendererComponent],
  templateUrl: './player-zone.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerZoneComponent {
  readonly role = input.required<PlayerRole>();
  readonly playerName = input.required<string>();
  readonly avatar = input.required<string>();
  readonly question = input.required<PuzzleQuestion>();
  readonly selectedOptionId = input<string | null>(null);
  readonly showHintButton = input<boolean>(false);
  readonly hintVisible = input<boolean>(false);

  readonly optionSelected = output<PuzzleOption>();
  readonly hintToggled = output<void>();

  protected readonly isChild = computed(() => this.role() === 'child');

  protected readonly containerClass = computed(() =>
    this.isChild()
      ? 'bg-gradient-to-b from-amber-50 via-orange-50/40 to-amber-50/80 border-amber-200'
      : 'bg-gradient-to-b from-indigo-50 via-sky-50/40 to-indigo-50/80 border-indigo-200',
  );

  protected readonly badgeClass = computed(() =>
    this.isChild()
      ? 'bg-amber-200/80 text-amber-950 border-amber-300'
      : 'bg-indigo-200/80 text-indigo-950 border-indigo-300',
  );

  protected optionButtonClass(optionId: string): string {
    const isSelected = this.selectedOptionId() === optionId;
    if (this.isChild()) {
      return isSelected
        ? 'bg-amber-200 border-amber-500 border-b-amber-600 ring-2 ring-amber-400 scale-[0.98]'
        : 'bg-white border-amber-200 border-b-amber-300 hover:bg-amber-50/70';
    }
    return isSelected
      ? 'bg-indigo-200 border-indigo-500 border-b-indigo-600 ring-2 ring-indigo-400 scale-[0.98]'
      : 'bg-white border-indigo-200 border-b-indigo-300 hover:bg-indigo-50/70';
  }
}
