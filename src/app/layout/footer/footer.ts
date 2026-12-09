import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { config } from '../../config';
import { IconFork, IconStar } from '../../shared/icons/feather-icons';

interface GitHubRepoInfo {
  stargazers_count?: number;
  forks_count?: number;
}

/**
 * Footer with credit and GitHub stars/forks (port of footer.js).
 * Counts are fetched at runtime and hidden when the request fails
 * (rate limits, renamed repo, offline).
 */
@Component({
  selector: 'app-footer',
  imports: [IconStar, IconFork],
  template: `
    <footer class="footer">
      <div class="social">
        <ul>
          @for (social of socials; track social.url) {
            <li>
              <a [href]="social.url" [attr.aria-label]="social.name" target="_blank" rel="noreferrer">
                @switch (social.name) {
                  @case ('GitHub') { <svg app-icon-github aria-hidden="true"></svg> }
                  @case ('Instagram') { <svg app-icon-instagram aria-hidden="true"></svg> }
                  @case ('Twitter') { <svg app-icon-twitter aria-hidden="true"></svg> }
                  @case ('Linkedin') { <svg app-icon-linkedin aria-hidden="true"></svg> }
                  @case ('Codepen') { <svg app-icon-codepen aria-hidden="true"></svg> }
                }
              </a>
            </li>
          }
        </ul>
      </div>

      <div class="credit">
        <a [href]="repoUrl">
          <div>Designed &amp; Built by Brittany Chiang</div>
          @if (stars() && forks()) {
            <div class="github-stats">
              <span>
                <svg app-icon-star aria-hidden="true"></svg>
                <span>{{ stars() }}</span>
              </span>
              <span>
                <svg app-icon-fork aria-hidden="true"></svg>
                <span>{{ forks() }}</span>
              </span>
            </div>
          }
        </a>
      </div>
    </footer>
  `,
  styles: `
    @use 'styles/mixins' as *;

    .footer {
      @include flex-center;
      flex-direction: column;
      height: auto;
      min-height: 70px;
      padding: 15px;
      text-align: center;
    }

    .social {
      display: none;

      @include bp(768px) {
        display: block;
        width: 100%;
        max-width: 270px;
        margin: 0 auto 10px;
        color: var(--light-slate);
      }

      ul {
        @include flex-between;
        padding: 0;
        margin: 0;
        list-style: none;

        a {
          padding: 10px;
          svg {
            width: 20px;
            height: 20px;
          }
        }
      }
    }

    .credit {
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      line-height: 1;

      a {
        padding: 10px;
      }

      .github-stats {
        margin-top: 10px;

        & > span {
          display: inline-flex;
          align-items: center;
          margin: 0 7px;
        }
        svg {
          display: inline-block;
          margin-right: 5px;
          width: 14px;
          height: 14px;
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly socials = config.socialMedia;
  readonly repoUrl = `https://github.com/${config.githubRepo.owner}/${config.githubRepo.repo}`;

  readonly stars = signal<string | null>(null);
  readonly forks = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.http
        .get<GitHubRepoInfo>(`https://api.github.com/repos/${config.githubRepo.owner}/${config.githubRepo.repo}`)
        .subscribe({
          next: (info) => {
            if (info.stargazers_count) this.stars.set(info.stargazers_count.toLocaleString());
            if (info.forks_count) this.forks.set(info.forks_count.toLocaleString());
          },
          error: () => {
            // counts stay hidden on failure, as in the original
          },
        });
    });
  }
}
