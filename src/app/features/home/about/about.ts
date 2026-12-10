import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { config } from '../../../config';

/**
 * About: markdown-driven copy, skills list, photo with hover effect
 * (port of about.js). Image uses the optimized sharp variants.
 */
@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: 'about.html',
  styleUrl: 'about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  readonly urls = config.urls;
  readonly skills = ['JavaScript (ES6+)', 'TypeScript', 'React', 'Eleventy', 'Node.js', 'WordPress'];
}
