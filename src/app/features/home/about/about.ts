import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TPipe } from '../../../shared/pipes/t.pipe';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { config } from '../../../config';
import { I18nService } from '../../../core/i18n.service';

/**
 * About: markdown-driven copy, skills list, photo with hover effect
 * (port of about.js). Image uses the optimized sharp variants.
 */
@Component({
  selector: 'app-about',
  imports: [RevealDirective, TPipe],
  templateUrl: 'about.html',
  styleUrl: 'about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  readonly urls = config.urls;
  private readonly i18n = inject(I18nService);
  readonly skills = this.i18n.tList('about.skills');
}
