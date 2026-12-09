import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../data/content.service';
import { SeoService } from '../../core/seo.service';

/**
 * Post detail and tag listing (ports of templates/post.js and templates/tag.js).
 * Route input comes from withComponentInputBinding (path segment).
 */
@Component({
  selector: 'app-post-or-tag',
  imports: [RouterLink],
  template: `
    @if (post(); as post) {
      <article class="post-container">
        <span class="breadcrumb">
          <span class="arrow">&larr;</span>
          <a routerLink="/pensieve">All memories</a>
        </span>

        <header class="post-header">
          <h1 class="medium-heading">{{ post.title }}</h1>
          <p class="subtitle">
            <time>{{ formatDate(post.date) }}</time>
            <span>&nbsp;&mdash;&nbsp;</span>
            @for (tag of post.tags; track tag; let i = $index) {
              <a [routerLink]="['/pensieve/tags', tagSlugFor(tag)]" class="tag" [class.mr]="i < post.tags.length - 1">#{{ tag }}</a>
            }
          </p>
        </header>

        <div class="post-content" [innerHTML]="post.html"></div>
      </article>
    } @else if (tag(); as tag) {
      <main class="tag-container">
        <span class="breadcrumb">
          <span class="arrow">&larr;</span>
          <a routerLink="/pensieve">All memories</a>
        </span>

        <h1 class="tag-heading">
          <span>#{{ tag.name }}</span>
          <span class="all-tags"><a routerLink="/pensieve/tags">View all tags</a></span>
        </h1>

        <ul class="fancy-list">
          @for (p of tagPosts(); track p.slug) {
            <li>
              <h2><a [routerLink]="p.slug">{{ p.title }}</a></h2>
              <p class="subtitle">
                <time>{{ formatDate(p.date) }}</time>
                <span>&nbsp;&mdash;&nbsp;</span>
                @for (t of p.tags; track t) {
                  <a [routerLink]="['/pensieve/tags', tagSlugFor(t)]" class="tag">#{{ t }}</a>
                }
              </p>
            </li>
          }
        </ul>
      </main>
    } @else {
      <main class="fill-height"></main>
    }
  `,
  styles: `
    @use 'styles/mixins' as *;

    .post-container,
    .tag-container {
      margin: 0 auto;
      max-width: 1000px;
    }

    .tag-container {
      h1 {
        margin-bottom: 50px;
      }
      ul {
        color: var(--light-slate);

        li {
          font-size: var(--fz-xxl);
          h2 {
            font-size: var(--fz-xxl);
            margin-bottom: 5px;
          }
        }
      }

      .all-tags {
        display: block;
        font-size: var(--fz-lg);
        line-height: 1.5;
        margin: 20px 0 0;
        a {
          color: var(--slate);
          font-family: var(--font-mono);
          font-size: var(--fz-md);
        }
      }
    }

    .post-header,
    .tag-heading {
      margin-bottom: 50px;
    }

    .post-content {
      margin-bottom: 100px;
      color: var(--light-slate);

      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin: 2em 0 1em;
        color: var(--lightest-slate);
      }

      p {
        margin: 1em 0;
        line-height: 1.5;
        color: var(--light-slate);
      }

      a {
        @include inline-link;
      }

      code {
        background-color: var(--lightest-navy);
        color: var(--lightest-slate);
        border-radius: var(--border-radius);
        font-size: var(--fz-sm);
        padding: 0.2em 0.4em;
        font-family: var(--font-mono);
      }

      pre {
        margin: 2em 0;
        border-radius: var(--border-radius);
        background-color: var(--lightest-navy);

        code {
          background-color: transparent;
          padding: 0;
          font-size: var(--fz-sm);
          line-height: 1.6;
        }

        &.shiki {
          padding: 20px;
          overflow-x: auto;

          .highlight-line {
            display: inline-block;
            width: 100%;
            background-color: var(--lightest-navy);
          }
        }
      }

      .code-title {
        background-color: var(--lightest-navy);
        color: var(--slate);
        font-family: var(--font-mono);
        font-size: var(--fz-xs);
        padding: 10px 20px;
      }

      .code-block pre.shiki {
        border-radius: 0 0 var(--border-radius) var(--border-radius);
      }

      img {
        max-width: 100%;
        border-radius: var(--border-radius);
      }

      blockquote {
        border-left: 3px solid var(--green);
        margin: 1em 0;
        padding-left: 1em;
        color: var(--lightest-slate);
      }
    }

    .tag {
      color: var(--green);
      &.mr {
        margin-right: 10px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostTag implements OnInit {
  /** Route segment after /pensieve/ for posts, or tag slug under /pensieve/tags/. */
  readonly slug = input<string>('');
  readonly tagSlug = input<string>('');

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly post = computed(() =>
    this.tagSlug() ? undefined : this.content.postBySlug(`pensieve/${this.slug()}`),
  );

  readonly tag = computed(() =>
    this.tagSlug()
      ? this.content.tags.find((t) => t.slug === this.tagSlug()) ?? null
      : null,
  );

  readonly tagPosts = computed(() =>
    this.tag() ? this.content.postsByTag(this.tag()!.slug) : [],
  );

  ngOnInit(): void {
    const post = this.post();
    if (post) {
      this.seo.setSeo({ title: post.title, description: post.description, path: post.slug });
    } else if (this.tag()) {
      this.seo.setSeo({ title: `Tagged: #${this.tag()!.name}`, path: `pensieve/tags/${this.tag()!.slug}` });
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  tagSlugFor(tag: string): string {
    return this.content.tagSlug(tag);
  }
}
