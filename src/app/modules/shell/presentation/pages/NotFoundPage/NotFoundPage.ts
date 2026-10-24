import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../../i18n';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, TranslatePipe],
  template: `
    <div class="not-found">
      <div class="not-found__content">
        <h1>404</h1>
        <p>{{ 'productCard.notFound' | t }}</p>
        <a routerLink="/" class="not-found__link">
          {{ 'common.back' | t }}
        </a>
      </div>
    </div>
  `,
  styleUrl: './NotFoundPage.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {}
