import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-pensieve',
  imports: [],
  template: `<div class="fill-height"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pensieve {}
