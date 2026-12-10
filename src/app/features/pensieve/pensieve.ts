import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TPipe } from '../../shared/pipes/t.pipe';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../data/content.service';
import { SeoService } from '../../core/seo.service';
import { config } from '../../config';

/**
 * Pensieve: post cards grid (port of pensieve/index.js).
 */
@Component({
  selector: 'app-pensieve',
  imports: [RouterLink, TPipe],
  templateUrl: 'pensieve.html',
  styleUrl: 'pensieve.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pensieve {
  readonly urls = config.urls;
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly posts = computed(() => this.content.posts);

  constructor() {
    this.seo.setSeo({ title: 'Pensieve', path: 'pensieve' });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }

  tagSlug(tag: string): string {
    return this.content.tagSlug(tag);
  }
}
