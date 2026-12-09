import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  PLATFORM_ID,
  afterNextRender,
  inject,
  output,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IconLoader } from '../../shared/icons/icon-loader';

/**
 * Loader with animated logo (port of loader.js).
 * animejs v3 (MIT) timeline: stroke-draw hexagon -> fade in B -> scale out.
 * finishLoading is emitted when the animation completes; the shell then
 * reveals the page. The v4+ API differs, so v3 is pinned (see MIGRATION.md).
 */
@Component({
  selector: 'app-loader',
  imports: [IconLoader],
  template: `
    <div class="loader mounted">
      <div class="logo-wrapper mounted">
        <svg app-icon-loader id="logo" aria-hidden="true"></svg>
      </div>
    </div>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .loader {
      @include flex-center;
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      background-color: var(--dark-navy);
      z-index: 99;

      .logo-wrapper {
        width: max-content;
        max-width: 100px;
        transition: var(--transition);
        opacity: 1;

        svg {
          display: block;
          width: 100%;
          height: 100%;
          margin: 0 auto;
          fill: none;
          user-select: none;
          #B {
            opacity: 0;
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Loader {
  readonly finishLoading = output<void>();

  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.document.body.classList.add('hidden');
      this.animate();
    });
  }

  private animate(): void {
    void import('animejs').then(
      (anime) => {
        const logo = this.document.getElementById('logo');
        if (!logo) {
          this.done();
          return;
        }
        const timeline = anime.default.timeline({
          complete: () => this.done(),
        });
        timeline
          .add({
            targets: '#logo path:not(#B path)',
            delay: 300,
            duration: 1500,
            easing: 'easeInOutQuart',
            strokeDashoffset: [anime.default.setDashoffset, 0],
          })
          .add({ targets: '#logo #B', duration: 700, easing: 'easeInOutQuart', opacity: 1 })
          .add({ targets: '#logo', delay: 500, duration: 300, easing: 'easeInOutQuart', opacity: 0, scale: 0.1 })
          .add({ targets: '.loader', duration: 200, easing: 'easeInOutQuart', opacity: 0, zIndex: -1 });
      },
      () => this.done(), // module load failed: finish without animation
    );
  }

  private done(): void {
    this.document.body.classList.remove('hidden');
    this.finishLoading.emit();
  }
}
