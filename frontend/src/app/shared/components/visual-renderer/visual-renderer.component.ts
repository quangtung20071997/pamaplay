import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { PuzzleVisualItem, VisualColor } from '../../../core/models';

const COLOR_HEX_MAP: Record<VisualColor, { fill: string; stroke: string }> = {
  red: { fill: '#ef4444', stroke: '#b91c1c' },
  blue: { fill: '#3b82f6', stroke: '#1d4ed8' },
  yellow: { fill: '#facc15', stroke: '#ca8a04' },
  green: { fill: '#22c55e', stroke: '#15803d' },
  purple: { fill: '#a855f7', stroke: '#7e22ce' },
  orange: { fill: '#f97316', stroke: '#c2410c' },
  pink: { fill: '#ec4899', stroke: '#be185d' },
  teal: { fill: '#14b8a6', stroke: '#0f766e' },
};

@Component({
  selector: 'app-visual-renderer',
  templateUrl: './visual-renderer.component.html',
  styles: [':host { display: inline-flex; justify-content: center; align-items: center; min-width: 0; } svg, span { max-width: 100%; } svg { height: auto; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisualRendererComponent {
  readonly item = input.required<PuzzleVisualItem>();

  protected readonly palette = computed(() => {
    const color = this.item().color ?? 'blue';
    return COLOR_HEX_MAP[color];
  });

  protected readonly sizeClass = computed(() => {
    switch (this.item().size) {
      case 'sm':
        return 'w-8 h-8 sm:w-10 sm:h-10';
      case 'lg':
        return 'w-12 h-12 sm:w-16 sm:h-16';
      default:
        return 'w-10 h-10 sm:w-12 sm:h-12';
    }
  });

  protected readonly rotationStyle = computed(() => {
    const deg = this.item().rotation ?? 0;
    return deg !== 0 ? `rotate(${deg}deg)` : null;
  });
}
