import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';
import { ProductBoxSkeleton } from '../ProductBox/ProductBoxSkeleton';

@Component({
  selector: 'section[app-popular-products-skeleton]',
  imports: [TranslatePipe, ProductBoxSkeleton],
  template: `
    <h2 class="popular-products__title">{{ 'products.popular.title' | t }}</h2>
    <div class="popular-products__grid">
      @for (i of [1, 2, 3]; track i) {
        <div app-product-box-skeleton></div>
      }
    </div>
  `,
  styleUrl: './PopularProducts.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'popular-products' },
})
export class PopularProductsSkeleton {}
