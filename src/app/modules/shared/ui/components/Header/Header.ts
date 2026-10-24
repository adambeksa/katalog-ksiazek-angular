import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';
import { ROUTES } from '../../../../../app.routes';
import { Navigation } from '../Navigation/Navigation';

@Component({
  selector: 'header[app-header]',
  imports: [RouterLink, TranslatePipe, Navigation],
  template: `
    <div class="header__container">
      <a [routerLink]="ROUTES.HOME.path" class="header__logo">
        <h1 class="header__title">{{ 'meta.title' | t }}</h1>
      </a>
      <nav app-navigation></nav>
    </div>
  `,
  styleUrl: './Header.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'header' },
})
export class Header {
  protected readonly ROUTES = ROUTES;
}
