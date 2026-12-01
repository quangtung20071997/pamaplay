import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PuzzleOption, PuzzleQuestion } from '../../../../core/models';
import { ProgressService } from '../../../../core/services/progress.service';
import { PlayerZoneComponent } from '../../components/player-zone/player-zone.component';
import { RaceTrackComponent } from '../../components/race-track/race-track.component';

const PHASE1_CHILD_PREVIEW_QUESTION: PuzzleQuestion = {
  id: '00000000-0000-4000-8000-000000000001',
  role: 'child',
  category: 'pattern',
  promptText: 'Hình nào điền vào dấu ? tiếp theo?',
  promptVisuals: [
    { kind: 'shape', shape: 'circle', color: 'blue', size: 'md' },
    { kind: 'shape', shape: 'square', color: 'yellow', size: 'md' },
    { kind: 'shape', shape: 'circle', color: 'blue', size: 'md' },
    { kind: 'shape', shape: 'square', color: 'yellow', size: 'md' },
    { kind: 'slot', label: '?', size: 'md' },
  ],
  options: [
    {
      id: 'c-opt-1',
      visuals: [{ kind: 'shape', shape: 'circle', color: 'blue', size: 'md' }],
      ariaLabel: 'Hình tròn màu xanh dương',
    },
    {
      id: 'c-opt-2',
      visuals: [{ kind: 'shape', shape: 'triangle', color: 'red', size: 'md' }],
      ariaLabel: 'Hình tam giác màu đỏ',
    },
    {
      id: 'c-opt-3',
      visuals: [{ kind: 'shape', shape: 'square', color: 'yellow', size: 'md' }],
      ariaLabel: 'Hình vuông màu vàng',
    },
    {
      id: 'c-opt-4',
      visuals: [{ kind: 'shape', shape: 'star', color: 'green', size: 'md' }],
      ariaLabel: 'Ngôi sao màu xanh lá',
    },
  ],
  correctOptionId: 'c-opt-1',
  pedagogicalHint:
    'Bố/mẹ hãy hỏi con: Hình tròn xanh và hình vuông vàng đang đứng xen kẽ nhau như thế nào?',
  difficultyLevel: 1,
};

const PHASE1_PARENT_PREVIEW_QUESTION: PuzzleQuestion = {
  id: '00000000-0000-4000-8000-000000000002',
  role: 'parent',
  category: 'logic_sequence',
  promptText: 'Tìm số tiếp theo của dãy quy luật:',
  promptVisuals: [
    { kind: 'text', label: '3' },
    { kind: 'text', label: '7' },
    { kind: 'text', label: '15' },
    { kind: 'text', label: '31' },
    { kind: 'slot', label: '?' },
  ],
  options: [
    { id: 'p-opt-1', label: '61', ariaLabel: 'Đáp án 61' },
    { id: 'p-opt-2', label: '62', ariaLabel: 'Đáp án 62' },
    { id: 'p-opt-3', label: '63', ariaLabel: 'Đáp án 63' },
    { id: 'p-opt-4', label: '64', ariaLabel: 'Đáp án 64' },
  ],
  correctOptionId: 'p-opt-3',
  pedagogicalHint: 'Mỗi số tiếp theo bằng số trước nhân 2 rồi cộng thêm 1.',
  difficultyLevel: 2,
};

@Component({
  selector: 'app-race-game-page',
  imports: [RaceTrackComponent, PlayerZoneComponent],
  templateUrl: './race-game-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RaceGamePageComponent {
  private readonly progressService = inject(ProgressService);

  protected readonly profile = toSignal(this.progressService.getProfile());
  protected readonly childQuestion = signal<PuzzleQuestion>(PHASE1_CHILD_PREVIEW_QUESTION);
  protected readonly parentQuestion = signal<PuzzleQuestion>(PHASE1_PARENT_PREVIEW_QUESTION);

  protected readonly childStep = signal<number>(3);
  protected readonly parentStep = signal<number>(4);
  protected readonly totalSteps = signal<number>(10);

  protected readonly childSelectedId = signal<string | null>(null);
  protected readonly parentSelectedId = signal<string | null>(null);
  protected readonly showHint = signal<boolean>(false);

  protected onChildSelect(option: PuzzleOption): void {
    this.childSelectedId.set(option.id);
  }

  protected onParentSelect(option: PuzzleOption): void {
    this.parentSelectedId.set(option.id);
  }

  protected onToggleHint(): void {
    this.showHint.update((visible) => !visible);
  }
}
