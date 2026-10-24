import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Skeleton } from '../../../../shared/ui/components/Skeleton/Skeleton';

@Component({
  selector: 'div[app-product-box-skeleton]',
  imports: [Skeleton],
  template: `
    <div app-skeleton height="200px" width="100%"></div>
    <div class="product-box-skeleton__info">
      <div app-skeleton height="24px" width="70%" class="product-box-skeleton__mb-2"></div>
      <div app-skeleton height="16px" width="100%" class="product-box-skeleton__mb-1"></div>
      <div app-skeleton height="16px" width="90%" class="product-box-skeleton__mb-1"></div>
      <div app-skeleton height="16px" width="40%" class="product-box-skeleton__mb-3"></div>
      <div
        app-skeleton
        height="36px"
        width="100%"
        borderRadius="5px"
        class="product-box-skeleton__mt-auto"
      ></div>
    </div>
  `,
  styleUrl: './ProductBoxSkeleton.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-box-skeleton' },
})
export class ProductBoxSkeleton {}
