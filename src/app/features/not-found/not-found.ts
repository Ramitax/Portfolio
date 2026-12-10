import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TPipe } from '../../shared/pipes/t.pipe';
import { RouterLink } from '@angular/router';

/**
 * 404 page (port of 404.js): fadeup entrance with navDelay.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TPipe],
  templateUrl: 'not-found.html',
  styleUrl: 'not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  readonly mounted = signal(false);

  constructor() {
    setTimeout(() => this.mounted.set(true), 1000); // navDelay
  }
}
