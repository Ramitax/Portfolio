import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';

/** Dot-path translation pipe: {{ 'nav.about' | t }}. Reactive to language changes. */
@Pipe({
  name: 't',
  pure: false,
})
export class TPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(path: string): string {
    return this.i18n.t(path);
  }
}
