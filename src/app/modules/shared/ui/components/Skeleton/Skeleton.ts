import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'div[app-skeleton]',
  template: '',
  styleUrl: './Skeleton.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'skeleton',
    '[style.width]': 'width()',
    '[style.height]': 'height()',
    '[style.border-radius]': 'borderRadius()',
  },
})
export class Skeleton {
  readonly width = input<string>();
  readonly height = input<string>();
  readonly borderRadius = input<string>();
}
