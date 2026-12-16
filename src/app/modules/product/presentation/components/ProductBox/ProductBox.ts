import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';
import { ROUTES } from '../../../../../app.routes';
import type { IProduct } from '../../../domain/interfaces/IProduct.interface';

const EMPTY_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

@Component({
  selector: 'div[app-product-box]',
  imports: [RouterLink, TranslatePipe],
  template: `
    <img
      class="product-box__image"
      [src]="product().image"
      [alt]="product().name"
      loading="lazy"
      decoding="async"
      (error)="onImageError($event)"
    />
    <div class="product-box__info">
      <h3 class="product-box__title">{{ product().name }}</h3>
      <div class="product-box__meta">
        <span class="product-box__author">{{ product().author }}</span>
        <span class="product-box__epoch">{{ product().epoch }}</span>
        <span class="product-box__kind">{{ product().kind }}</span>
        @if (product().features.includes('audiobook')) {
          <span class="product-box__audio" title="Audiobook"> Audiobook </span>
        }
      </div>
      <a [routerLink]="ROUTES.PRODUCT_DETAILS.path(product().id)" class="product-box__link">
        {{ 'products.box.viewDetails' | t }}
      </a>
    </div>
  `,
  styleUrl: './ProductBox.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-box' },
})
export class ProductBox {
  readonly product = input.required<IProduct>();

  protected readonly ROUTES = ROUTES;

  // Transparent pixel: on a broken cover the tinted .product-box__image background shows instead
  protected onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src !== EMPTY_IMAGE) img.src = EMPTY_IMAGE;
  }
}
