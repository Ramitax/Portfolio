import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <app-header />
    <main id="content">
      <router-outlet />
    </main>
    <app-footer />
  `,
  // layout components imported once the shell is built (Phase 3)
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
