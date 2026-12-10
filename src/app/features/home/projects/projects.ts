import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../../data/content.service';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { RouterLink } from '@angular/router';
import { IconExternal } from '../../../shared/icons/feather-icons';
import { IconFolder } from '../../../shared/icons/feather-icons';
import { IconGitHub } from '../../../shared/icons/feather-icons';
import { config } from '../../../config';
import { TPipe } from '../../../shared/pipes/t.pipe';

const GRID_LIMIT = 6;

/**
 * Other Noteworthy Projects: 6-card grid with Show More/Less
 * (port of projects.js). Stagger via --delay CSS variable.
 */
@Component({
  selector: 'app-projects',
  imports: [RouterLink, RevealDirective, IconFolder, IconGitHub, IconExternal, TPipe],
  templateUrl: 'projects.html',
  styleUrl: 'projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly routes = config.routes;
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
