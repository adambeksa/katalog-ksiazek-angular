import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';
import type { IProduct } from '../../../domain/interfaces/IProduct.interface';

@Component({
  selector: 'div[app-product-attribution]',
  imports: [TranslatePipe],
  template: `
    <div class="product-attribution__header">
      <img
        src="/assets/wolne-lektury-logo.png"
        [alt]="'attribution.wolneLektury' | t"
        class="product-attribution__logo"
      />
    </div>

    <div class="product-attribution__content">
      <div class="product-attribution__item">
        <strong>{{ 'attribution.source' | t }}</strong> {{ 'attribution.sourceText' | t }}
        <a
          [href]="product().url"
          target="_blank"
          rel="noopener noreferrer"
          class="product-attribution__link"
        >
          {{ 'attribution.wolneLektury' | t }}
        </a>
      </div>

      <div class="product-attribution__item">
        <strong>{{ 'attribution.license' | t }}</strong>
        @if (product().license && !product().licenseUrl) {
          {{ product().license }}
        } @else {
          <a
            [href]="product().licenseUrl || product().url"
            target="_blank"
            rel="noopener noreferrer"
            class="product-attribution__link"
          >
            {{ product().license || ('attribution.licenseFallback' | t) }}
          </a>
        }
      </div>

      @if (product().audioArtist) {
        <div class="product-attribution__item">
          <strong>{{ 'attribution.narrator' | t }}</strong> {{ product().audioArtist }}
        </div>
      }

      @if (product().audioDirector) {
        <div class="product-attribution__item">
          <strong>{{ 'attribution.director' | t }}</strong> {{ product().audioDirector }}
        </div>
      }
    </div>
  `,
  styleUrl: './ProductAttribution.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-attribution' },
})
export class ProductAttribution {
  readonly product = input.required<IProduct>();
}
