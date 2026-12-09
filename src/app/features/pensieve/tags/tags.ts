import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-tags',
  imports: [],
  template: `<div class="fill-height"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tags {}
