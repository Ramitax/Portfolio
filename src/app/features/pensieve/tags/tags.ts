import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../../data/content.service';
import { SeoService } from '../../../core/seo.service';

/**
 * Tag index with counts (port of pensieve/tags.js).
 */
@Component({
  selector: 'app-tags',
  imports: [RouterLink],
  template: `
    <main class="container">
      <span class="breadcrumb">
        <span class="arrow">&larr;</span>
        <a routerLink="/pensieve">All memories</a>
      </span>

      <h1>Tags</h1>
      <ul class="fancy-list">
        @for (tag of tags(); track tag.slug) {
          <li>
            <a [routerLink]="['/pensieve/tags', tag.slug]" class="inline-link">
              {{ tag.name }} <span class="count">({{ tag.count }})</span>
            </a>
          </li>
        }
      </ul>
    </main>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .container {
      max-width: 1000px;

      h1 {
        margin-bottom: 50px;
      }

      ul {
        color: var(--light-slate);

        li {
          font-size: var(--fz-xxl);

          a {
            color: var(--light-slate);

            .count {
              color: var(--slate);
              font-family: var(--font-mono);
              font-size: var(--fz-md);
            }
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tags {
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly tags = computed(() => this.content.tags);

  constructor() {
    this.seo.setSeo({ title: 'Tags', path: 'pensieve/tags' });
  }
}
