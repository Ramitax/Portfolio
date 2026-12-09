import { Directive, ElementRef, inject, input, output } from '@angular/core';

/**
 * Emits when a pointerdown/touchstart lands outside the host element
 * (port of useOnClickOutside).
 */
@Directive({
  selector: '[appClickOutside]',
  host: {
    '(document:mousedown)': 'onPointer($event)',
    '(document:touchstart)': 'onPointer($event)',
  },
})
export class ClickOutsideDirective {
  /** Disable the listeners while false (e.g. closed menu). */
  readonly appClickOutside = input(true, { transform: (v: unknown) => v !== false });

  readonly clickOutside = output<void>();

  private readonly el = inject(ElementRef<HTMLElement>);

  onPointer(event: Event): void {
    if (!this.appClickOutside()) return;
    const target = event.target as Node;
    if (this.el.nativeElement && !this.el.nativeElement.contains(target)) {
      this.clickOutside.emit();
    }
  }

}
