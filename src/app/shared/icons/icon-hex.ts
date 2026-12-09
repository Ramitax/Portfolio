import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'svg[app-icon-hex]',
  standalone: true,
  template: `
    <svg:g transform="translate(-8, -2)">
      <svg:g transform="translate(11, 5)">
        <polygon
          stroke="currentColor"
          stroke-width="5"
          stroke-linecap="round"
          stroke-linejoin="round"
          points="39 0 0 22 0 67 39 90 78 68 78 23"
          fill="currentColor"
        />
      </svg:g>
    </svg:g>
  `,
  host: { viewBox: '0 0 84 96', fill: 'none' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconHex {}
