import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TPipe } from '../../../shared/pipes/t.pipe';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../../data/content.service';
import { SeoService } from '../../../core/seo.service';
import { config } from '../../../config';

/**
 * Tag index with counts (port of pensieve/tags.js).
 */
@Component({
  selector: 'app-tags',
  imports: [RouterLink, TPipe],
  templateUrl: 'tags.html',
  styleUrl: 'tags.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tags {
  readonly routes = config.routes;
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly tags = computed(() => this.content.tags);

  constructor() {
    this.seo.setSeo({ title: 'Tags', path: 'pensieve/tags' });
  }
}
