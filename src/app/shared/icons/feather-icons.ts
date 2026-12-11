import { ChangeDetectionStrategy, Component } from '@angular/core';

// Feather-style icons ported verbatim from the original repo (MIT).

@Component({
  selector: 'svg[app-icon-external]',
  standalone: true,
  template: `
    <svg:path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></svg:path>
    <svg:polyline points="15 3 21 3 21 9"></svg:polyline>
    <svg:line x1="10" y1="14" x2="21" y2="3"></svg:line>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconExternal {}

@Component({
  selector: 'svg[app-icon-folder]',
  standalone: true,
  template: `<svg:path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></svg:path>`,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconFolder {}

@Component({
  selector: 'svg[app-icon-star]',
  standalone: true,
  template: `<svg:polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></svg:polygon>`,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconStar {}

@Component({
  selector: 'svg[app-icon-fork]',
  standalone: true,
  template: `
    <svg:line x1="6" y1="3" x2="6" y2="15"></svg:line>
    <svg:circle cx="18" cy="6" r="3"></svg:circle>
    <svg:circle cx="6" cy="18" r="3"></svg:circle>
    <svg:path d="M18 9a9 9 0 0 1-9 9"></svg:path>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconFork {}

@Component({
  selector: 'svg[app-icon-github]',
  standalone: true,
  template: `
    <svg:path
      d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconGitHub {}

@Component({
  selector: 'svg[app-icon-instagram]',
  standalone: true,
  template: `
    <svg:rect x="2" y="2" width="20" height="20" rx="5" ry="5"></svg:rect>
    <svg:path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></svg:path>
    <svg:line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></svg:line>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconInstagram {}

@Component({
  selector: 'svg[app-icon-twitter]',
  standalone: true,
  template: `<svg:path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></svg:path>`,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconTwitter {}

@Component({
  selector: 'svg[app-icon-linkedin]',
  standalone: true,
  template: `
    <svg:path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></svg:path>
    <svg:rect x="2" y="9" width="4" height="12"></svg:rect>
    <svg:circle cx="4" cy="4" r="2"></svg:circle>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconLinkedin {}

@Component({
  selector: 'svg[app-icon-codepen]',
  standalone: true,
  template: `
    <svg:polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></svg:polygon>
    <svg:line x1="12" y1="22" x2="12" y2="15.5"></svg:line>
    <svg:polyline points="22 8.5 12 15.5 2 8.5"></svg:polyline>
    <svg:polyline points="2 15.5 12 8.5 22 15.5"></svg:polyline>
    <svg:line x1="12" y1="2" x2="12" y2="8.5"></svg:line>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconCodepen {}

@Component({
  selector: 'svg[app-icon-sun]',
  standalone: true,
  template: `
    <svg:circle cx="12" cy="12" r="5"></svg:circle>
    <svg:line x1="12" y1="1" x2="12" y2="3"></svg:line>
    <svg:line x1="12" y1="21" x2="12" y2="23"></svg:line>
    <svg:line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></svg:line>
    <svg:line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></svg:line>
    <svg:line x1="1" y1="12" x2="3" y2="12"></svg:line>
    <svg:line x1="21" y1="12" x2="23" y2="12"></svg:line>
    <svg:line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></svg:line>
    <svg:line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></svg:line>
  `,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconSun {}

@Component({
  selector: 'svg[app-icon-moon]',
  standalone: true,
  template: `<svg:path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></svg:path>`,
  host: { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconMoon {}
