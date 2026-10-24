import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Skeleton } from '../../../../shared/ui/components/Skeleton/Skeleton';

@Component({
  selector: 'div[app-product-filters-skeleton]',
  imports: [Skeleton],
  template: `<div app-skeleton width="100%" height="81px"></div>`,
  styleUrl: './ProductFilters.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-filters' },
})
export class ProductFiltersSkeleton {}
