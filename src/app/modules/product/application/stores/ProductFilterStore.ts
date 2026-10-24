import { Injectable, computed, inject, signal } from '@angular/core';
import { ProductStore } from './ProductStore';
import { ProductFilterService } from '../../domain/services/ProductFilterService';
import type { IProductFilters } from '../../domain/interfaces/IProductFilters.interface';
import { I18n } from '../../../../i18n';

const productFilterService = new ProductFilterService();

@Injectable({ providedIn: 'root' })
export class ProductFilterStore {
  private productStore = inject(ProductStore);
  private i18n = inject(I18n);

  readonly filters = signal<IProductFilters>(this.defaultFilters());
  readonly page = signal(1);
  readonly itemsPerPage = signal(20);

  readonly filterOptions = computed(() =>
    productFilterService.buildFilterOptions(this.productStore.products()),
  );

  readonly filteredResult = computed(() =>
    productFilterService.filterAndPaginate(this.productStore.products(), {
      filters: this.filters(),
      page: this.page(),
      limit: this.itemsPerPage(),
    }),
  );

  readonly filteredProducts = computed(() => this.filteredResult().items);
  readonly totalItems = computed(() => this.filteredResult().total);
  readonly totalPages = computed(() => Math.ceil(this.totalItems() / this.itemsPerPage()));

  setFilter(key: keyof IProductFilters, value: string) {
    this.filters.update((filters) => ({
      ...filters,
      [key]: value,
    }));
    this.page.set(1);
  }

  setPage(newPage: number) {
    this.page.set(newPage);
  }

  resetFilters() {
    this.filters.set(this.defaultFilters());
    this.page.set(1);
  }

  private defaultFilters(): IProductFilters {
    return {
      author: this.i18n.t('common.all'),
      epoch: this.i18n.t('common.all'),
      genre: this.i18n.t('common.all'),
      kind: this.i18n.t('common.all'),
    };
  }
}
