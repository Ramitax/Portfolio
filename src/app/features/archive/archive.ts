import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContentService } from '../../data/content.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SeoService } from '../../core/seo.service';
import { IconExternal } from '../../shared/icons/feather-icons';
import { IconGitHub } from '../../shared/icons/feather-icons';

/**
 * Archive: responsive table of all projects (port of archive.js).
 */
@Component({
  selector: 'app-archive',
  imports: [RevealDirective, IconExternal, IconGitHub],
  template: `
    <header appReveal>
      <h1 class="big-heading">Archive</h1>
      <p class="subtitle">A big list of things I've worked on</p>
    </header>

    <div class="table-container" appReveal [appReveal]="{ delay: 200, viewFactor: 0 }">
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Title</th>
            <th class="hide-on-mobile">Made at</th>
            <th class="hide-on-mobile">Built with</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          @for (project of projects(); track project.title; let i = $index) {
            <tr appReveal [appReveal]="{ delay: i * 10 }">
              <td class="overline year">{{ yearOf(project.date) }}</td>
              <td class="title">{{ project.title }}</td>
              <td class="company hide-on-mobile">
                @if (project.company) { <span>{{ project.company }}</span> } @else { <span>—</span> }
              </td>
              <td class="tech hide-on-mobile">
                @for (item of project.tech; track item; let j = $index) {
                  <span>{{ item }}</span>
                  @if (j !== project.tech.length - 1) { <span class="separator">&middot;</span> }
                }
              </td>
              <td class="links">
                <div>
                  @if (project.external) {
                    <a [href]="project.external" aria-label="External Link"><svg app-icon-external aria-hidden="true"></svg></a>
                  }
                  @if (project.github) {
                    <a [href]="project.github" aria-label="GitHub Link"><svg app-icon-github aria-hidden="true"></svg></a>
                  }
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .table-container {
      margin: 100px -20px;

      @media (max-width: 768px) {
        margin: 50px -10px;
      }

      table {
        width: 100%;
        border-collapse: collapse;

        .hide-on-mobile {
          @media (max-width: 768px) {
            display: none;
          }
        }

        tbody tr {
          &:hover,
          &:focus {
            background-color: var(--light-navy);
          }
        }

        th,
        td {
          padding: 10px;
          text-align: left;

          &:first-child {
            padding-left: 20px;

            @media (max-width: 768px) {
              padding-left: 10px;
            }
          }
          &:last-child {
            padding-right: 20px;

            @media (max-width: 768px) {
              padding-right: 10px;
            }
          }

          svg {
            width: 20px;
            height: 20px;
          }
        }

        tr {
          cursor: default;

          td:first-child {
            border-top-left-radius: var(--border-radius);
            border-bottom-left-radius: var(--border-radius);
          }
          td:last-child {
            border-top-right-radius: var(--border-radius);
            border-bottom-right-radius: var(--border-radius);
          }
        }

        td {
          &.year {
            padding-right: 20px;

            @media (max-width: 768px) {
              padding-right: 10px;
              font-size: var(--fz-sm);
            }
          }

          &.title {
            padding-top: 15px;
            padding-right: 20px;
            color: var(--lightest-slate);
            font-size: var(--fz-xl);
            font-weight: 600;
            line-height: 1.25;
          }

          &.company {
            font-size: var(--fz-lg);
            white-space: nowrap;
          }

          &.tech {
            font-size: var(--fz-xxs);
            font-family: var(--font-mono);
            line-height: 1.5;
            .separator {
              margin: 0 5px;
            }
            span {
              display: inline-block;
            }
          }

          &.links {
            min-width: 100px;

            div {
              display: flex;
              align-items: center;

              a {
                @include flex-center;
                flex-shrink: 0;
              }

              a + a {
                margin-left: 10px;
              }
            }
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Archive {
  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly projects = computed(() => this.content.allProjects);

  constructor() {
    this.seo.setSeo({ title: 'Archive', path: 'archive' });
  }

  yearOf(date: string): string {
    return String(new Date(date).getFullYear());
  }
}
