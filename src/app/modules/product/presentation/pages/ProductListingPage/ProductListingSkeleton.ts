import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { Breadcrumbs } from '../../../../shared/ui/components/Breadcrumbs/Breadcrumbs';
import { ProductBoxSkeleton } from '../../components/ProductBox/ProductBoxSkeleton';
import { ProductFiltersSkeleton } from '../../components/ProductFilters/ProductFiltersSkeleton';
import { ProductListingHead } from './ProductListingHead';

@Component({
  selector: 'div[app-product-listing-skeleton]',
  imports: [Breadcrumbs, ProductBoxSkeleton, ProductFiltersSkeleton, ProductListingHead],
  template: `
    <nav app-breadcrumbs></nav>

    <div app-product-filters-skeleton></div>

    <div app-product-listing-head></div>
    <div class="product-listing__grid">
      @for (i of [1, 2, 3, 4, 5, 6, 7, 8, 9]; track i) {
        <div app-product-box-skeleton></div>
      }
    </div>
  `,
  styleUrl: './ProductListingPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-listing' },
})
export class ProductListingSkeleton {}
