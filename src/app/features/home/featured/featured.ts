import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { TPipe } from '../../../shared/pipes/t.pipe';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { IconExternal } from '../../../shared/icons/feather-icons';
import { IconGitHub } from '../../../shared/icons/feather-icons';

/**
 * Featured projects: alternating image/content grid with tinted covers
 * (port of featured.js). Images use the optimized sharp variants.
 */
@Component({
  selector: 'app-featured',
  imports: [RevealDirective, IconGitHub, IconExternal, TPipe],
  templateUrl: 'featured.html',
  styleUrl: 'featured.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Featured {
  private readonly content = inject(ContentService);
  readonly featured = computed(() => this.content.featured);

  /** WebP/AVIF srcset from the sharp-optimized variants next to the original. */
  optimizedSrcset(cover: string, format: 'webp' | 'avif' = 'webp'): string {
    const parsed = cover.replace(/\.(png|jpe?g)$/i, '');
    return [1000, 700, 400]
      .map((w) => `${parsed}-${w}w.${format} ${w}w`)
      .join(', ');
  }
}
