import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  PLATFORM_ID,
  ViewEncapsulation,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Location, isPlatformBrowser } from '@angular/common';
import { TranslatePipe } from '../../../../../i18n';
import { ProductStore } from '../../../application/stores/ProductStore';
import { DownloadModal } from '../../components/DownloadModal/DownloadModal';
import { ProductAttribution } from '../../components/ProductAttribution/ProductAttribution';
import { Breadcrumbs } from '../../../../shared/ui/components/Breadcrumbs/Breadcrumbs';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { ProductNotFound } from '../../components/ProductNotFound/ProductNotFound';

@Component({
  selector: 'app-product-card-page',
  imports: [
    TranslatePipe,
    DownloadModal,
    ProductAttribution,
    Breadcrumbs,
    ProductCardSkeleton,
    ProductNotFound,
  ],
  template: `
    @if (isLoading()) {
      <div app-product-card-skeleton></div>
    }

    @if (notFound()) {
      <div app-product-not-found></div>
    } @else if (product(); as product) {
      <div class="product-card-page">
        <nav app-breadcrumbs [currentLabel]="product.name"></nav>

        <button class="product-card-page__back-link" (click)="goBack()">
          {{ 'common.back' | t }}
        </button>

        <div class="product-card-page__details">
          <div class="product-card-page__image-section">
            <img class="product-card-page__main-image" [src]="product.image" [alt]="product.name" />
          </div>

          <div class="product-card-page__info-section">
            <h2>{{ product.author }}</h2>
            <h1>{{ product.name }}</h1>

            <dl class="product-card-page__facts">
              <div>
                <dt>{{ 'products.filters.epoch' | t }}</dt>
                <dd>{{ product.epoch }}</dd>
              </div>
              <div>
                <dt>{{ 'products.filters.kind' | t }}</dt>
                <dd>{{ product.kind }}</dd>
              </div>
              <div>
                <dt>{{ 'products.filters.genre' | t }}</dt>
                <dd>{{ product.genre }}</dd>
              </div>
            </dl>

            <div class="product-card-page__description-section">
              <h3>{{ 'productCard.descriptionTitle' | t }}</h3>
              <div
                class="product-card-page__description-content"
                [innerHTML]="product.description"
              ></div>
            </div>

            <div app-product-attribution [product]="product"></div>

            <div class="product-card-page__actions">
              <button class="product-card-page__read-button" (click)="handleDownload()">
                {{ 'productCard.readBook' | t }}
              </button>

              @if (hasAudio()) {
                <button class="product-card-page__audio-button" (click)="handleAudioDownload()">
                  {{ 'productCard.listenAudiobook' | t }}
                </button>
              }
            </div>
          </div>
        </div>

        @if (showDownloadModal()) {
          <app-download-modal [product]="product" (close)="showDownloadModal.set(false)" />
        }

        @if (showAudioModal()) {
          <app-download-modal
            [product]="product"
            [title]="'downloadModal.audiobookTitle' | t"
            [formats]="product.audioFormats"
            (close)="showAudioModal.set(false)"
          />
        }
      </div>
    }
  `,
  styleUrl: './ProductCardPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardPage implements OnInit {
  // Parametr :id z trasy (withComponentInputBinding w app.config.ts)
  readonly id = input.required<string>();

  private readonly store = inject(ProductStore);
  private readonly location = inject(Location);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly product = this.store.currentProduct;
  protected readonly isLoading = this.store.isLoading;

  protected readonly notFound = computed(() => !this.isLoading() && !this.product());
  protected readonly showDownloadModal = signal(false);
  protected readonly showAudioModal = signal(false);

  protected readonly hasAudio = computed(() => {
    const audioFormats = this.product()?.audioFormats;
    return !!audioFormats && Object.keys(audioFormats).length > 0;
  });

  ngOnInit() {
    // Dane ładuje tylko przeglądarka - serwer renderuje skeleton
    if (isPlatformBrowser(this.platformId)) {
      this.store.loadProductById(this.id());
    }
  }

  protected handleDownload() {
    this.showDownloadModal.set(true);
  }

  protected handleAudioDownload() {
    this.showAudioModal.set(true);
  }

  protected goBack() {
    this.location.back();
  }
}
