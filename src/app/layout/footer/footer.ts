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
import { I18nService } from '../../core/i18n.service';
import { TPipe } from '../../shared/pipes/t.pipe';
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
  imports: [IconStar, IconFork, TPipe],
  templateUrl: 'footer.html',
  styleUrl: 'footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly i18n = inject(I18nService);

  readonly socials = config.socialMedia;
  readonly repoUrl = config.urls.githubRepo(config.githubRepo.owner, config.githubRepo.repo);

  readonly stars = signal<string | null>(null);
  readonly forks = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      this.http
        .get<GitHubRepoInfo>(config.urls.githubApiRepo(config.githubRepo.owner, config.githubRepo.repo))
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
