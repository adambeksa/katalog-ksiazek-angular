import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, output } from '@angular/core';
import { FilterSelect } from './FilterSelect';
import type { IProductFilters } from '../../../domain/interfaces/IProductFilters.interface';
import type { IFilterOptions } from '../../../domain/interfaces/IFilterOptions.interface';

export interface FilterChange {
  key: keyof IProductFilters;
  value: string;
}

@Component({
  selector: 'div[app-product-filters]',
  imports: [FilterSelect],
  template: `
    <div
      app-filter-select
      label="Autor:"
      [value]="filters().author || ''"
      [options]="filterOptions().authors"
      (valueChange)="handleFilterChange('author', $event)"
    ></div>

    <div
      app-filter-select
      label="Epoka:"
      [value]="filters().epoch || ''"
      [options]="filterOptions().epochs"
      (valueChange)="handleFilterChange('epoch', $event)"
    ></div>

    <div
      app-filter-select
      label="Gatunek:"
      [value]="filters().genre || ''"
      [options]="filterOptions().genres"
      (valueChange)="handleFilterChange('genre', $event)"
    ></div>

    <div
      app-filter-select
      label="Rodzaj:"
      [value]="filters().kind || ''"
      [options]="filterOptions().kinds"
      (valueChange)="handleFilterChange('kind', $event)"
    ></div>
  `,
  styleUrl: './ProductFilters.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'product-filters' },
})
export class ProductFilters {
  readonly filters = input.required<IProductFilters>();
  readonly filterOptions = input.required<IFilterOptions>();

  readonly filterChange = output<FilterChange>();

  protected handleFilterChange(key: keyof IProductFilters, value: string) {
    this.filterChange.emit({ key, value });
  }
}
