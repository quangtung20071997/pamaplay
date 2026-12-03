import { Directive, ElementRef, inject, input, OnChanges, output } from '@angular/core';

/** Completes a physical gesture only on the same enabled choice and game turn. */
@Directive({
  selector: 'button[playChoice]',
  host: {
    '(pointerdown)': 'press($event)',
    '(pointerup)': 'release($event)',
    '(pointercancel)': 'cancel($event)',
    '(lostpointercapture)': 'cancel($event)',
    '(click)': 'activate($event)',
  },
})
export class PlayChoiceDirective implements OnChanges {
  readonly playChoice = input.required<string | null>();
  readonly allowPointer = input(true);
  readonly chosen = output<string>();
  private readonly button = inject<ElementRef<HTMLButtonElement>>(ElementRef).nativeElement;
  private readonly pointers = new Set<number>();
  ngOnChanges(): void {
    this.pointers.clear();
  }
  press(event: PointerEvent): void {
    if (!this.playChoice() || !this.allowPointer() || this.button.disabled || event.button !== 0)
      return;
    this.pointers.add(event.pointerId);
    this.button.setPointerCapture(event.pointerId);
  }
  cancel(event: PointerEvent): void {
    this.pointers.delete(event.pointerId);
  }
  release(event: PointerEvent): void {
    const turn = this.playChoice();
    if (
      this.pointers.delete(event.pointerId) &&
      turn &&
      !this.button.disabled &&
      this.button.contains(document.elementFromPoint(event.clientX, event.clientY))
    )
      this.chosen.emit(turn);
  }
  activate(event: MouseEvent): void {
    // Native keyboard and assistive activations have no physical pointer gesture.
    const turn = this.playChoice();
    if (turn && !this.button.disabled && event.detail === 0 && !(event as PointerEvent).pointerType)
      this.chosen.emit(turn);
  }
}
