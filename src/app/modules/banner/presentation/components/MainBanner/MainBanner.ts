import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';
import { ROUTES } from '../../../../../app.routes';

@Component({
  selector: 'section[app-main-banner]',
  imports: [RouterLink, TranslatePipe],
  template: `
    <h1 class="banner__title">{{ 'banner.title' | t }}</h1>
    <p class="banner__text">
      {{ 'banner.text' | t }}
      <a href="https://wolnelektury.pl/" class="banner__link">
        {{ 'banner.source' | t }}
      </a>
      . {{ 'banner.description' | t }}
    </p>
    <a [routerLink]="ROUTES.PRODUCTS.path" class="banner__cta">
      {{ 'banner.cta' | t }}
    </a>
  `,
  styleUrl: './MainBanner.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'banner' },
})
export class MainBanner {
  protected readonly ROUTES = ROUTES;
}
