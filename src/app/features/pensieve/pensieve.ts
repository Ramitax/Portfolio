import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../data/content.service';
import { SeoService } from '../../core/seo.service';

/**
 * Pensieve: post cards grid (port of pensieve/index.js).
 */
@Component({
  selector: 'app-pensieve',
  imports: [RouterLink],
  template: `
    <main class="container">
      <header>
        <h1 class="big-heading">Pensieve</h1>
        <p class="subtitle">
          <a href="https://www.wizardingworld.com/writing-by-jk-rowling/pensieve">a collection of memories</a>
        </p>
      </header>

      <ul class="grid">
        @for (post of posts(); track post.slug) {
          <li class="post">
            <div class="post__inner">
              <header>
                <div class="post__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="bookmark">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <h5 class="post__title">
                  <a [routerLink]="post.slug">{{ post.title }}</a>
                </h5>
                <p class="post__desc">{{ post.description }}</p>
              </header>

              <footer>
                <span class="post__date">{{ formatDate(post.date) }}</span>
                <ul class="post__tags">
                  @for (tag of post.tags; track tag) {
                    <li>
                      <a [routerLink]="['/pensieve/tags', tagSlug(tag)]" class="inline-link">#{{ tag }}</a>
                    </li>
                  }
                </ul>
              </footer>
            </div>
          </li>
        }
      </ul>
    </main>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .container > header {
      margin-bottom: 100px;
      text-align: center;
    }

    .grid {
      @include reset-list;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 15px;
      margin-top: 50px;
      position: relative;

      @media (max-width: 1080px) {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      }
    }

    .post {
      transition: var(--transition);
      cursor: default;

      @media (prefers-reduced-motion: no-preference) {
        &:hover,
        &:focus-within {
          .post__inner {
            transform: translateY(-7px);
          }
        }
      }

      a {
        position: relative;
        z-index: 1;
      }

      .post__inner {
        @include box-shadow;
        @include flex-between;
        flex-direction: column;
        align-items: flex-start;
        position: relative;
        height: 100%;
        padding: 2rem 1.75rem;
        border-radius: var(--border-radius);
        transition: var(--transition);
        background-color: var(--light-navy);

        header,
        a {
          width: 100%;
        }
      }

      .post__icon {
        @include flex-between;
        color: var(--green);
        margin-bottom: 30px;
        margin-left: -5px;

        svg {
          width: 40px;
          height: 40px;
        }
      }

      .post__title {
        margin: 0 0 10px;
        color: var(--lightest-slate);
        font-size: var(--fz-xxl);

        a {
          position: static;

          &::before {
            content: '';
            display: block;
            position: absolute;
            z-index: 0;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
          }
        }
      }

      .post__desc {
        color: var(--light-slate);
        font-size: 17px;
      }

      .post__date {
        color: var(--light-slate);
        font-family: var(--font-mono);
        font-size: var(--fz-xxs);
        text-transform: uppercase;
      }

      ul.post__tags {
        display: flex;
        align-items: flex-end;
        flex-wrap: wrap;
        padding: 0;
        margin: 0;
        list-style: none;

        li {
          color: var(--green);
          font-family: var(--font-mono);
          font-size: var(--fz-xxs);
          line-height: 1.75;

          &:not(:last-of-type) {
            margin-right: 15px;
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pensieve {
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
