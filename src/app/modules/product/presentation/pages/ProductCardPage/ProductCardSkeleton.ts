import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';
import { Skeleton } from '../../../../shared/ui/components/Skeleton/Skeleton';
import { Breadcrumbs } from '../../../../shared/ui/components/Breadcrumbs/Breadcrumbs';

@Component({
  selector: 'div[app-product-card-skeleton]',
  imports: [TranslatePipe, Skeleton, Breadcrumbs],
  template: `
    <div class="container">
      <nav app-breadcrumbs></nav>
      <button class="product-card-page__back-link">
        {{ 'common.back' | t }}
      </button>

      <div class="product-card-page__details">
        <div class="product-card-page__image-section">
          <div app-skeleton height="400px" width="100%" borderRadius="8px"></div>
        </div>

        <div class="product-card-page__info-section">
          <div
            app-skeleton
            height="24px"
            width="150px"
            class="product-card-page__skeleton-mb-2"
          ></div>
          <div
            app-skeleton
            height="48px"
            width="300px"
            class="product-card-page__skeleton-mb-4"
          ></div>

          <div class="product-card-page__description-section">
            <div
              app-skeleton
              height="28px"
              width="120px"
              class="product-card-page__skeleton-mb-2"
            ></div>
            <div
              app-skeleton
              height="16px"
              width="100%"
              class="product-card-page__skeleton-mb-1"
            ></div>
            <div
              app-skeleton
              height="16px"
              width="100%"
              class="product-card-page__skeleton-mb-1"
            ></div>
            <div
              app-skeleton
              height="16px"
              width="90%"
              class="product-card-page__skeleton-mb-1"
            ></div>
            <div
              app-skeleton
              height="16px"
              width="95%"
              class="product-card-page__skeleton-mb-1"
            ></div>
            <div
              app-skeleton
              height="16px"
              width="60%"
              class="product-card-page__skeleton-mb-1"
            ></div>
          </div>

          <div class="product-card-page__skeleton-mt-4">
            <div app-skeleton height="100px" width="100%" borderRadius="8px"></div>
          </div>

          <div class="product-card-page__actions product-card-page__skeleton-mt-4">
            <div
              app-skeleton
              height="48px"
              width="180px"
              borderRadius="24px"
              class="product-card-page__skeleton-mr-2"
            ></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './ProductCardPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-card-page' },
})
export class ProductCardSkeleton {}
