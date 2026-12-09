import { ChangeDetectionStrategy, Component } from '@angular/core';

// Temporary placeholder for post and tag pages (built in Phase 5).
@Component({
  selector: 'app-post-tag-placeholder',
  imports: [],
  template: `<div class="fill-height"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostTagPlaceholder {}
