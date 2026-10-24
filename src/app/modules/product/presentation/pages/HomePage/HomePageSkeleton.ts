import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MainBanner } from '../../../../banner/presentation/components/MainBanner/MainBanner';
import { PopularProductsSkeleton } from '../../components/PopularProducts/PopularProductsSkeleton';

@Component({
  selector: 'div[app-home-page-skeleton]',
  imports: [MainBanner, PopularProductsSkeleton],
  template: `
    <section app-main-banner></section>
    <section app-popular-products-skeleton></section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'home' },
})
export class HomePageSkeleton {}
