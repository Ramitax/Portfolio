import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChildren } from '@angular/core';
import { ViewEncapsulation } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/**
 * Jobs: vertical ARIA tabs with sliding highlight (port of jobs.js).
 * Keyboard: ArrowUp/ArrowDown as the original, plus Left/Right/Home/End
 * (documented improvement — source had a null-arithmetic bug and incomplete
 * keyboard support).
 */
@Component({
  selector: 'app-jobs',
  imports: [RevealDirective],
  template: `
    <section id="jobs" appReveal>
      <h2 class="numbered-heading">Where I've Worked</h2>

      <div class="inner">
        <div class="tab-list" role="tablist" aria-label="Job tabs" (keydown)="onKeyDown($event)" tabindex="-1">
          @for (job of jobs(); track job.company; let i = $index) {
            <button
              #tab
              class="tab-button"
              [class.active]="activeTab() === i"
              (click)="select(i)"
              [id]="'tab-' + i"
              role="tab"
              [tabIndex]="activeTab() === i ? 0 : -1"
              [attr.aria-selected]="activeTab() === i"
              [attr.aria-controls]="'panel-' + i">
              <span>{{ job.company }}</span>
            </button>
          }
          <div class="highlight" [style.transform]="highlightTransform()"></div>
        </div>

        <div class="tab-panels">
          @for (job of jobs(); track job.company; let i = $index) {
            <div
              class="tab-panel"
              [class.visible]="activeTab() === i"
              [id]="'panel-' + i"
              role="tabpanel"
              [tabIndex]="activeTab() === i ? 0 : -1"
              [attr.aria-labelledby]="'tab-' + i"
              [attr.aria-hidden]="activeTab() !== i"
              [hidden]="activeTab() !== i">
              <h3>
                <span>{{ job.title }}</span>
                <span class="company">
                  &nbsp;@&nbsp;
                  <a [href]="job.url" class="inline-link">{{ job.company }}</a>
                </span>
              </h3>
              <p class="range">{{ job.range }}</p>
              <div [innerHTML]="job.html"></div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    section {
      max-width: 700px;
    }

    .inner {
      display: flex;

      @media (max-width: 600px) {
        display: block;
      }

      @media (min-width: 700px) {
        min-height: 340px;
      }
    }

    .tab-list {
      position: relative;
      z-index: 3;
      width: max-content;
      padding: 0;
      margin: 0;
      list-style: none;

      @media (max-width: 600px) {
        display: flex;
        overflow-x: auto;
        width: calc(100% + 100px);
        padding-left: 50px;
        margin-left: -50px;
        margin-bottom: 30px;
      }

      @media (max-width: 480px) {
        width: calc(100% + 50px);
        padding-left: 25px;
        margin-left: -25px;
      }
    }

    .tab-button {
      @include green-link;
      display: flex;
      align-items: center;
      width: 100%;
      height: var(--tab-height);
      padding: 0 20px 2px;
      border-left: 2px solid var(--lightest-navy);
      background-color: transparent;
      color: var(--slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      text-align: left;
      white-space: nowrap;
      cursor: pointer;

      &.active {
        color: var(--green);
      }

      @media (max-width: 768px) {
        padding: 0 15px 2px;
      }

      @media (max-width: 600px) {
        @include flex-center;
        min-width: 120px;
        padding: 0 15px;
        border-left: 0;
        border-bottom: 2px solid var(--lightest-navy);
        text-align: center;
      }

      &:hover,
      &:focus {
        background-color: var(--light-navy);
      }
    }

    .highlight {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 10;
      width: 2px;
      height: var(--tab-height);
      border-radius: var(--border-radius);
      background: var(--green);
      transform: translateY(0);
      transition: transform 0.25s var(--easing);
      transition-delay: 0.1s;

      @media (max-width: 600px) {
        top: auto;
        bottom: 0;
        width: 100%;
        max-width: var(--tab-width);
        height: 2px;
        margin-left: 50px;
      }

      @media (max-width: 480px) {
        margin-left: 25px;
      }
    }

    .tab-panels {
      position: relative;
      width: 100%;
      margin-left: 20px;

      @media (max-width: 600px) {
        margin-left: 0;
      }
    }

    .tab-panel {
      width: 100%;
      height: auto;
      padding: 10px 5px;

      &.visible {
        animation: fade 250ms var(--easing);
      }

      ul {
        @include fancy-list;
      }

      h3 {
        margin-bottom: 2px;
        font-size: var(--fz-xxl);
        font-weight: 500;
        line-height: 1.3;

        .company {
          color: var(--green);
        }
      }

      .range {
        margin-bottom: 25px;
        color: var(--light-slate);
        font-family: var(--font-mono);
        font-size: var(--fz-xs);
      }
    }

    @keyframes fade {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `,
  // None: markdown HTML injected with [innerHTML] must receive the
  // fancy-list / inline-link styles (they live in the global stylesheet).
  encapsulation: ViewEncapsulation.None,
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
