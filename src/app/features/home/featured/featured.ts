import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { IconExternal } from '../../../shared/icons/feather-icons';
import { IconGitHub } from '../../../shared/icons/feather-icons';

/**
 * Featured projects: alternating image/content grid with tinted covers
 * (port of featured.js). Images use the optimized sharp variants.
 */
@Component({
  selector: 'app-featured',
  imports: [RevealDirective, IconGitHub, IconExternal],
  template: `
    <section id="projects">
      <h2 class="numbered-heading" appReveal>Some Things I've Built</h2>

      <ul class="grid">
        @for (project of featured(); track project.title; let i = $index) {
          <li class="project" appReveal [appReveal]="{ delay: i * 100 }">
            <div class="project-content">
              <div>
                <p class="project-overline">Featured Project</p>
                <h3 class="project-title">
                  <a [href]="project.external || project.github">{{ project.title }}</a>
                </h3>
                <div class="project-description" [innerHTML]="project.html"></div>
                @if (project.tech.length) {
                  <ul class="project-tech-list">
                    @for (tech of project.tech; track tech) {
                      <li>{{ tech }}</li>
                    }
                  </ul>
                }
                <div class="project-links">
                  @if (project.cta) {
                    <a [href]="project.cta" aria-label="Course Link" class="cta">Learn More</a>
                  }
                  @if (project.github) {
                    <a [href]="project.github" aria-label="GitHub Link">
                      <svg app-icon-github aria-hidden="true"></svg>
                    </a>
                  }
                  @if (project.external && !project.cta) {
                    <a [href]="project.external" aria-label="External Link" class="external">
                      <svg app-icon-external aria-hidden="true"></svg>
                    </a>
                  }
                </div>
              </div>
            </div>

            <div class="project-image">
              <a [href]="project.external || project.github || '#'">
                <picture>
                  @if (project.cover) {
                    <source [srcset]="optimizedSrcset(project.cover)" type="image/webp" />
                    <source [srcset]="optimizedSrcset(project.cover, 'avif')" type="image/avif" />
                  }
                  <img
                    class="img"
                    [src]="project.cover"
                    [alt]="project.title"
                    width="700"
                    height="438"
                    loading="lazy"
                  />
                </picture>
              </a>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .grid {
      @include reset-list;

      a {
        position: relative;
        z-index: 1;
      }
    }

    .project {
      position: relative;
      display: grid;
      grid-gap: 10px;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      align-items: center;

      @media (max-width: 768px) {
        @include box-shadow;
      }

      &:not(:last-of-type) {
        margin-bottom: 100px;

        @media (max-width: 768px) {
          margin-bottom: 70px;
        }
        @media (max-width: 480px) {
          margin-bottom: 30px;
        }
      }

      &:nth-of-type(odd) {
        .project-content {
          grid-column: 7 / -1;
          text-align: right;

          @media (max-width: 1080px) {
            grid-column: 5 / -1;
          }
          @media (max-width: 768px) {
            grid-column: 1 / -1;
            padding: 40px 40px 30px;
            text-align: left;
          }
          @media (max-width: 480px) {
            padding: 25px 25px 20px;
          }
        }
        .project-tech-list {
          justify-content: flex-end;

          @media (max-width: 768px) {
            justify-content: flex-start;
          }
          li {
            margin: 0 0 5px 20px;

            @media (max-width: 768px) {
              margin: 0 10px 5px 0;
            }
          }
        }
        .project-links {
          justify-content: flex-end;
          margin-left: 0;
          margin-right: -10px;

          @media (max-width: 768px) {
            justify-content: flex-start;
            margin-left: -10px;
            margin-right: 0;
          }
        }
        .project-image {
          grid-column: 1 / 8;

          @media (max-width: 768px) {
            grid-column: 1 / -1;
          }
        }
      }

      .project-content {
        position: relative;
        grid-column: 1 / 7;
        grid-row: 1 / -1;

        @media (max-width: 1080px) {
          grid-column: 1 / 9;
        }
        @media (max-width: 768px) {
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 100%;
          grid-column: 1 / -1;
          padding: 40px 40px 30px;
          z-index: 5;
        }
        @media (max-width: 480px) {
          padding: 30px 25px 20px;
        }
      }

      .project-overline {
        margin: 10px 0;
        color: var(--green);
        font-family: var(--font-mono);
        font-size: var(--fz-xs);
        font-weight: 400;
      }

      .project-title {
        color: var(--lightest-slate);
        font-size: clamp(24px, 5vw, 28px);

        @media (min-width: 768px) {
          margin: 0 0 20px;
        }
        @media (max-width: 768px) {
          color: var(--white);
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
      }

      .project-description {
        @include box-shadow;
        position: relative;
        z-index: 2;
        padding: 25px;
        border-radius: var(--border-radius);
        background-color: var(--light-navy);
        color: var(--light-slate);
        font-size: var(--fz-lg);

        @media (max-width: 768px) {
          padding: 20px 0;
          background-color: transparent;
          box-shadow: none;
        }

        a {
          @include inline-link;
        }
        strong {
          color: var(--white);
          font-weight: normal;
        }
      }

      .project-tech-list {
        display: flex;
        flex-wrap: wrap;
        position: relative;
        z-index: 2;
        margin: 25px 0 10px;
        padding: 0;
        list-style: none;

        li {
          margin: 0 20px 5px 0;
          color: var(--light-slate);
          font-family: var(--font-mono);
          font-size: var(--fz-xs);
          white-space: nowrap;
        }

        @media (max-width: 768px) {
          margin: 10px 0;
          li {
            margin: 0 10px 5px 0;
            color: var(--lightest-slate);
          }
        }
      }

      .project-links {
        display: flex;
        align-items: center;
        position: relative;
        margin-top: 10px;
        margin-left: -10px;
        color: var(--lightest-slate);

        a {
          @include flex-center;
          padding: 10px;

          &.external svg {
            width: 22px;
            height: 22px;
            margin-top: -4px;
          }

          svg {
            width: 20px;
            height: 20px;
          }
        }

        .cta {
          @include small-button;
          margin: 10px;
        }
      }

      .project-image {
        @include box-shadow;
        grid-column: 6 / -1;
        grid-row: 1 / -1;
        position: relative;
        z-index: 1;

        @media (max-width: 768px) {
          grid-column: 1 / -1;
          height: 100%;
          opacity: 0.25;
        }

        a {
          width: 100%;
          height: 100%;
          background-color: var(--green);
          border-radius: var(--border-radius);
          vertical-align: middle;

          &:hover,
          &:focus {
            background: transparent;
            outline: 0;

            &::before,
            .img {
              background: transparent;
              filter: none;
            }
          }

          &::before {
            content: '';
            position: absolute;
            inset: 0;
            z-index: 3;
            transition: var(--transition);
            background-color: var(--navy);
            mix-blend-mode: screen;
          }
        }

        .img {
          border-radius: var(--border-radius);
          mix-blend-mode: multiply;
          filter: grayscale(100%) contrast(1) brightness(90%);
          max-width: 100%;
          height: auto;
          display: block;

          @media (max-width: 768px) {
            object-fit: cover;
            width: 100%;
            height: 100%;
            filter: grayscale(100%) contrast(1) brightness(50%);
          }
        }
      }
    }
  `,
  // None: markdown HTML injected with [innerHTML] must receive the
  // inline-link / box-shadow styles from the global stylesheet.
  encapsulation: ViewEncapsulation.None,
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
