import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Featured } from './featured/featured';
import { Hero } from './hero/hero';
import { Jobs } from './jobs/jobs';
import { Projects } from './projects/projects';

/**
 * Home page: hero, about, jobs, featured, projects, contact (port of index.js).
 * Section numbering runs via CSS counters reset on <main> (global styles).
 */
@Component({
  selector: 'app-home',
  imports: [Hero, About, Jobs, Featured, Projects, Contact],
  template: `
    <app-hero />
    <app-about />
    <app-jobs />
    <app-featured />
    <app-projects />
    <app-contact />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
