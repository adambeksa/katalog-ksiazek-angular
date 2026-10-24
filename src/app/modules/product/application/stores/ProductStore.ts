import { Injectable, computed, inject, signal } from '@angular/core';
import { ProductApiService } from '../../infrastructure/api-services/ProductApiService';
import type { IProduct } from '../../domain/interfaces/IProduct.interface';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private productApiService = inject(ProductApiService);

  readonly products = signal<IProduct[]>([]);
  readonly currentProduct = signal<IProduct | null>(null);
  // Startuje jako true, żeby SSR i pierwszy render pokazały skeleton zamiast pustej listy
  readonly isLoading = signal(true);
  readonly error = signal<unknown | null>(null);

  readonly popularProducts = computed(() => this.products().slice(0, 3));

  async loadAllProducts() {
    if (this.products().length > 0) {
      this.isLoading.set(false);
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);
    try {
      this.products.set(await this.productApiService.getAll());
    } catch (e) {
      this.error.set(e);
      console.error('Failed to load products:', e);
    } finally {
      this.isLoading.set(false);
    }
  }

  async loadProductById(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    this.currentProduct.set(null);
    try {
      this.currentProduct.set(await this.productApiService.getById(id));
    } catch (e) {
      this.error.set(e);
      console.error('Failed to load product:', e);
    } finally {
      this.isLoading.set(false);
    }
  }
}
