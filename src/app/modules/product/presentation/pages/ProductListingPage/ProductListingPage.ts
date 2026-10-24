import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslatePipe } from '../../../../../i18n';
import { ProductStore } from '../../../application/stores/ProductStore';
import { ProductFilterStore } from '../../../application/stores/ProductFilterStore';
import { ProductBox } from '../../components/ProductBox/ProductBox';
import { FilterChange, ProductFilters } from '../../components/ProductFilters/ProductFilters';
import { Breadcrumbs } from '../../../../shared/ui/components/Breadcrumbs/Breadcrumbs';
import { ProductListingSkeleton } from './ProductListingSkeleton';
import { ProductListingHead } from './ProductListingHead';

@Component({
  selector: 'app-product-listing-page',
  imports: [
    TranslatePipe,
    ProductBox,
    ProductFilters,
    Breadcrumbs,
    ProductListingSkeleton,
    ProductListingHead,
  ],
  template: `
    @if (productStore.isLoading()) {
      <div app-product-listing-skeleton></div>
    } @else {
      <div class="product-listing">
        <nav app-breadcrumbs></nav>

        <div
          app-product-filters
          [filters]="filterStore.filters()"
          [filterOptions]="filterStore.filterOptions()"
          (filterChange)="handleFilterChange($event)"
        ></div>

        <div app-product-listing-head></div>
        <div
          class="product-listing__grid"
          [style.counter-reset]="'book ' + (filterStore.page() - 1) * filterStore.itemsPerPage()"
        >
          @for (product of filterStore.filteredProducts(); track product.id) {
            <div app-product-box [product]="product"></div>
          }
        </div>

        @if (filterStore.filteredProducts().length === 0) {
          <div class="product-listing__empty">
            <p>{{ 'products.listing.empty' | t }}</p>
          </div>
        } @else {
          <div class="pagination">
            <button
              [disabled]="filterStore.page() === 1"
              class="pagination__button"
              (click)="previousPage()"
            >
              {{ 'products.pagination.previous' | t }}
            </button>
            <span class="pagination__info">
              {{
                'products.pagination.pageInfo'
                  | t: { page: filterStore.page(), total: filterStore.totalPages() }
              }}
            </span>
            <button
              [disabled]="filterStore.page() === filterStore.totalPages()"
              class="pagination__button"
              (click)="nextPage()"
            >
              {{ 'products.pagination.next' | t }}
            </button>
          </div>
        }
      </div>
    }
  `,
  styleUrl: './ProductListingPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListingPage implements OnInit {
  protected readonly productStore = inject(ProductStore);
  protected readonly filterStore = inject(ProductFilterStore);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    // Dane ładuje tylko przeglądarka - serwer renderuje skeleton
    if (isPlatformBrowser(this.platformId)) {
      this.productStore.loadAllProducts();
    }
  }

  protected handleFilterChange({ key, value }: FilterChange) {
    this.filterStore.setFilter(key, value);
  }

  protected previousPage() {
    if (this.filterStore.page() > 1) {
      this.filterStore.setPage(this.filterStore.page() - 1);
    }
  }

  protected nextPage() {
    if (this.filterStore.page() < this.filterStore.totalPages()) {
      this.filterStore.setPage(this.filterStore.page() + 1);
    }
  }
}
