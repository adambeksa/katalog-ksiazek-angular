import { ChangeDetectionStrategy, Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ProductStore } from '../../../application/stores/ProductStore';
import { MainBanner } from '../../../../banner/presentation/components/MainBanner/MainBanner';
import { PopularProducts } from '../../components/PopularProducts/PopularProducts';
import { HomePageSkeleton } from './HomePageSkeleton';

@Component({
  selector: 'app-home-page',
  imports: [MainBanner, PopularProducts, HomePageSkeleton],
  template: `
    <div class="home">
      @if (store.isLoading()) {
        <div app-home-page-skeleton></div>
      } @else {
        <section app-main-banner></section>
        <section app-popular-products [products]="store.popularProducts()"></section>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage implements OnInit {
  protected readonly store = inject(ProductStore);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit() {
    // Dane ładuje tylko przeglądarka - serwer renderuje skeleton
    if (isPlatformBrowser(this.platformId)) {
      this.store.loadAllProducts();
    }
  }
}
