import { ChangeDetectionStrategy, Component, model } from '@angular/core';

@Component({
  selector: 'app-control-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset>
      <legend>Cách điều khiển</legend>
      <button type="button" [attr.aria-pressed]="keyboard()" (click)="keyboard.set(true)">
        Chuột + bàn phím
      </button>
      <button type="button" [attr.aria-pressed]="!keyboard()" (click)="keyboard.set(false)">
        Chạm hoặc nhấp
      </button>
    </fieldset>
  `,
  styles: `
    fieldset {
      display: flex;
      gap: 4px;
      padding: 3px;
      border: 0;
    }
    legend {
      margin: auto;
      font-size: 0.85rem;
      font-weight: 750;
    }
    button {
      padding: 6px 12px;
      border: 1px solid #b8c9bc;
      border-radius: 9px;
      background: white;
      color: #345541;
      font-weight: 800;
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      background: #285f43;
      border-color: #285f43;
      color: white;
    }
    button:focus-visible {
      outline: 3px solid #2254aa;
      outline-offset: 2px;
    }
  `,
})
export class ControlPickerComponent {
  readonly keyboard = model.required<boolean>();
}
