import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';
import { ProductBox } from '../ProductBox/ProductBox';
import type { IProduct } from '../../../domain/interfaces/IProduct.interface';

@Component({
  selector: 'section[app-popular-products]',
  imports: [TranslatePipe, ProductBox],
  template: `
    <h2 class="popular-products__title">{{ 'products.popular.title' | t }}</h2>
    <div class="popular-products__grid">
      @for (product of products(); track product.id) {
        <div app-product-box [product]="product"></div>
      }
    </div>
  `,
  styleUrl: './PopularProducts.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'popular-products' },
})
export class PopularProducts {
  readonly products = input.required<IProduct[]>();
}
