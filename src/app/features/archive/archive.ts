import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContentService } from '../../data/content.service';
import { TPipe } from '../../shared/pipes/t.pipe';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SeoService } from '../../core/seo.service';
import { IconExternal } from '../../shared/icons/feather-icons';
import { IconGitHub } from '../../shared/icons/feather-icons';

/**
 * Archive: responsive table of all projects (port of archive.js).
 */
@Component({
  selector: 'app-archive',
  imports: [RevealDirective, IconExternal, IconGitHub, TPipe],
  templateUrl: 'archive.html',
  styleUrl: 'archive.scss',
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
