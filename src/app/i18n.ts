import { Injectable, Pipe, PipeTransform, inject } from '@angular/core';
import pl from '../translations/pl.json';

type Messages = { [key: string]: string | Messages };
type Params = Record<string, string | number>;

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly locale = 'pl';
  private readonly messages: Messages = pl;

  t(key: string, params?: Params): string {
    const message = key
      .split('.')
      .reduce<string | Messages | undefined>(
        (node, part) => (typeof node === 'object' ? node[part] : undefined),
        this.messages,
      );

    if (typeof message !== 'string') return key;
    if (!params) return message;

    return message.replace(/\{(\w+)\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  }
}

@Pipe({ name: 't' })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18n);

  transform(key: string, params?: Params): string {
    return this.i18n.t(key, params);
  }
}
