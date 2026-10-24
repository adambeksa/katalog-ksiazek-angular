import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { I18n } from '../../../../../i18n';
import { ROUTES } from '../../../../../app.routes';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

@Component({
  selector: 'nav[app-breadcrumbs]',
  imports: [RouterLink],
  template: `
    <ul class="breadcrumbs__list">
      @for (item of items(); track $index; let last = $last) {
        <li class="breadcrumbs__item">
          @if (item.path) {
            <a [routerLink]="item.path" class="breadcrumbs__link">
              {{ item.label }}
            </a>
          } @else {
            <span class="breadcrumbs__current" aria-current="page">
              {{ item.label }}
            </span>
          }
          @if (!last) {
            <span class="breadcrumbs__separator" aria-hidden="true">&rsaquo;</span>
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './Breadcrumbs.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' },
})
export class Breadcrumbs {
  readonly currentLabel = input<string>();

  private readonly router = inject(Router);
  private readonly i18n = inject(I18n);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly items = computed<BreadcrumbItem[]>(() => {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: this.i18n.t('nav.home'), path: ROUTES.HOME.path },
    ];

    const pathname = this.url().split(/[?#]/)[0];
    const segments = pathname.split('/').filter((segment) => segment !== '');
    let currentPath = '';

    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;

      let label: string | undefined;

      // Map route paths to translation keys
      if (currentPath === ROUTES.PRODUCTS.path) {
        label = this.i18n.t('nav.products');
      }

      if (isLast && this.currentLabel()) {
        label = this.currentLabel();
      }

      if (!label) {
        label = decodeURIComponent(segment);
      }

      breadcrumbs.push({
        label,
        path: isLast ? undefined : currentPath,
      });
    });

    return breadcrumbs;
  });
}
