import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';

// Nagłówek kolumn indeksu książek (ukryty na telefonie)
@Component({
  selector: 'div[app-product-listing-head]',
  imports: [TranslatePipe],
  template: `
    <span>{{ 'products.listing.columns.number' | t }}</span>
    <span></span>
    <span>{{ 'products.listing.columns.title' | t }}</span>
    <span>{{ 'products.filters.author' | t }}</span>
    <span>{{ 'products.filters.epoch' | t }}</span>
    <span>{{ 'products.filters.kind' | t }}</span>
    <span>{{ 'products.listing.columns.audio' | t }}</span>
  `,
  styleUrl: './ProductListingPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-listing__head', 'aria-hidden': 'true' },
})
export class ProductListingHead {}
