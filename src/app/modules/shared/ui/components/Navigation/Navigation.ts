import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';
import { ROUTES } from '../../../../../app.routes';

@Component({
  selector: 'nav[app-navigation]',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <a
      [routerLink]="ROUTES.HOME.path"
      routerLinkActive="router-link-exact-active"
      [routerLinkActiveOptions]="{ exact: true }"
      ariaCurrentWhenActive="page"
      class="navigation__link"
    >
      {{ 'nav.home' | t }}
    </a>
    <a
      [routerLink]="ROUTES.PRODUCTS.path"
      routerLinkActive="router-link-exact-active"
      [routerLinkActiveOptions]="{ exact: true }"
      ariaCurrentWhenActive="page"
      class="navigation__link"
    >
      {{ 'nav.products' | t }}
    </a>
  `,
  styleUrl: './Navigation.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'navigation' },
})
export class Navigation {
  protected readonly ROUTES = ROUTES;
}
