import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { RouterLink } from '@angular/router';
import { IconExternal } from '../../../shared/icons/feather-icons';
import { IconFolder } from '../../../shared/icons/feather-icons';
import { IconGitHub } from '../../../shared/icons/feather-icons';

const GRID_LIMIT = 6;

/**
 * Other Noteworthy Projects: 6-card grid with Show More/Less
 * (port of projects.js). Stagger via --delay CSS variable.
 */
@Component({
  selector: 'app-projects',
  imports: [RouterLink, RevealDirective, IconFolder, IconGitHub, IconExternal],
  template: `
    <section id="work" class="projects">
      <h2 class="projects-heading" appReveal>Other Noteworthy Projects</h2>

      <a class="archive-link" routerLink="/archive" appReveal>view the archive</a>

      <ul class="projects-grid">
        @for (project of projectsToShow(); track project.title; let i = $index) {
          <li class="project fadeup" [class.mounted]="mounted()" [style.--delay]="staggerDelay(i)">
            <div class="project-inner">
              <header>
                <div class="project-top">
                  <div class="folder">
                    <svg app-icon-folder aria-hidden="true"></svg>
                  </div>
                  <div class="project-links">
                    @if (project.github) {
                      <a [href]="project.github" aria-label="GitHub Link" target="_blank" rel="noreferrer">
                        <svg app-icon-github aria-hidden="true"></svg>
                      </a>
                    }
                    @if (project.external) {
                      <a [href]="project.external" aria-label="External Link" class="external" target="_blank" rel="noreferrer">
                        <svg app-icon-external aria-hidden="true"></svg>
                      </a>
                    }
                  </div>
                </div>
                <h3 class="project-title">
                  <a [href]="project.external || project.github || '#'">{{ project.title }}</a>
                </h3>
                <div class="project-description" [innerHTML]="project.html"></div>
              </header>
              <footer>
                @if (project.tech.length) {
                  <ul class="project-tech-list">
                    @for (tech of project.tech; track tech) {
                      <li>{{ tech }}</li>
                    }
                  </ul>
                }
              </footer>
            </div>
          </li>
        }
      </ul>

      <button class="more-button" (click)="toggleShowMore()">
        Show {{ showMore() ? 'Less' : 'More' }}
      </button>
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .projects {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .projects-heading {
      font-size: clamp(24px, 5vw, var(--fz-heading));
      color: var(--lightest-slate);
      font-weight: 600;
    }

    .archive-link {
      @include inline-link;
      font-family: var(--font-mono);
      font-size: var(--fz-sm);
      margin-top: -10px;
    }

    .projects-grid {
      @include reset-list;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      margin: 50px 0 0;

      @media (max-width: 1080px) {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      }
    }

    .project {
      @include box-shadow;
      transition: var(--transition);

      @media (prefers-reduced-motion: no-preference) {
        &:hover,
        &:focus-within {
          .project-inner {
            transform: translateY(-7px);
          }
        }
      }

      a {
        position: relative;
        z-index: 1;
      }

      .project-inner {
        @include box-shadow;
        @include flex-between;
        flex-direction: column;
        align-items: flex-start;
        position: relative;
        height: 100%;
        padding: 2rem 1.75rem;
        border-radius: var(--border-radius);
        background-color: var(--light-navy);
        transition: var(--transition);

        header,
        footer {
          a {
            @include flex-center;
            padding: 5px 7px;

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
        }
      }

      .project-top {
        @include flex-between;
        color: var(--light-slate);

        .folder svg {
          width: 40px;
          height: 40px;
          color: var(--green);
        }
      }

      .project-title {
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

      .project-description {
        color: var(--light-slate);
        font-size: 17px;

        a {
          @include inline-link;
        }
      }

      .project-tech-list {
        display: flex;
        align-items: flex-end;
        flex-grow: 1;
        flex-wrap: wrap;
        padding: 0;
        margin: 20px 0 0 0;
        list-style: none;

        li {
          font-family: var(--font-mono);
          font-size: var(--fz-xxs);
          line-height: 1.75;

          &:not(:last-of-type) {
            margin-right: 15px;
          }
        }
      }
    }

    .more-button {
      @include small-button;
      margin: 80px auto 0;
    }
  `,
  // None: markdown HTML injected with [innerHTML] must receive the
  // inline-link styles from the global stylesheet.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly content = inject(ContentService);

  readonly showMore = signal(false);
  readonly mounted = signal(true);
  readonly projects = computed(() => this.content.homeProjects);
  readonly projectsToShow = computed(() =>
    this.showMore() ? this.projects() : this.projects().slice(0, GRID_LIMIT),
  );

  staggerDelay(i: number): string {
    return `${i >= GRID_LIMIT ? (i - GRID_LIMIT) * 100 : 0}ms`;
  }

  toggleShowMore(): void {
    this.showMore.update((v) => !v);
  }
}
