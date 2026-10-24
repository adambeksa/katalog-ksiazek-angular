import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';

@Component({
  selector: 'div[app-product-not-found]',
  imports: [RouterLink, TranslatePipe],
  template: `
    <h1>{{ 'productCard.notFound' | t }}</h1>
    <a routerLink="/products" class="product-not-found__back-link">
      {{ 'productCard.backToList' | t }}
    </a>
  `,
  styleUrl: './ProductNotFound.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-not-found' },
})
export class ProductNotFound {}
