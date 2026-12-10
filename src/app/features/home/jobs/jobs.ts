import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChildren } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { TPipe } from '../../../shared/pipes/t.pipe';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/**
 * Jobs: vertical ARIA tabs with sliding highlight (port of jobs.js).
 * Keyboard: ArrowUp/ArrowDown as the original, plus Left/Right/Home/End
 * (documented improvement — source had a null-arithmetic bug and incomplete
 * keyboard support).
 */
@Component({
  selector: 'app-jobs',
  imports: [RevealDirective, TPipe],
  templateUrl: 'jobs.html',
  styleUrl: 'jobs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Jobs {
  private readonly content = inject(ContentService);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  readonly jobs = computed(() => this.content.jobs);
  readonly activeTab = signal(0);

  readonly highlightTransform = computed(() => {
    const i = this.activeTab();
    return `translateY(calc(${i} * var(--tab-height)))`;
  });

  select(i: number): void {
    this.activeTab.set(i);
  }

  onKeyDown(e: KeyboardEvent): void {
    const count = this.jobs().length;
    let next: number;
    switch (e.key) {
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (this.activeTab() - 1 + count) % count;
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        next = (this.activeTab() + 1) % count;
        break;
      case 'Home':
        next = 0;
        break;
      default:
        next = count - 1;
        break;
    }
    e.preventDefault();
    this.select(next);
    this.tabs()[next]?.nativeElement.focus();
  }
}
