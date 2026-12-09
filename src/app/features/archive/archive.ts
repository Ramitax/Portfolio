import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-archive',
  imports: [],
  template: `<div class="fill-height"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Archive {}
