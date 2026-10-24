import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'div[app-filter-select]',
  template: `
    <label class="filter-select__label">{{ label() }}</label>
    <div class="filter-select__toggle" [class.active]="isOpen()" (click)="handleToggle()">
      <span class="filter-select__value">{{ value() }}</span>
      <span class="filter-select__arrow">▼</span>
    </div>

    @if (isOpen()) {
      <div class="filter-select__dropdown">
        @if (options().length > 5) {
          <div class="filter-select__search-wrapper">
            <input
              #search
              type="text"
              class="filter-select__search"
              placeholder="Szukaj..."
              autofocus
              [value]="searchQuery()"
              (input)="searchQuery.set(search.value)"
            />
          </div>
        }
        <ul class="filter-select__options">
          @for (option of filteredOptions(); track option) {
            <li
              class="filter-select__item"
              [class.selected]="option === value()"
              (click)="handleSelect(option)"
            >
              {{ option }}
            </li>
          } @empty {
            <li class="filter-select__no-results">Brak wyników</li>
          }
        </ul>
      </div>
    }
  `,
  styleUrl: './FilterSelect.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'filter-select',
    '(document:mousedown)': 'handleClickOutside($event)',
  },
})
export class FilterSelect {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly options = input.required<string[]>();

  readonly valueChange = output<string>();

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly isOpen = signal(false);
  protected readonly searchQuery = signal('');

  protected readonly filteredOptions = computed(() =>
    this.options().filter((option) =>
      option.toLowerCase().includes(this.searchQuery().toLowerCase()),
    ),
  );

  protected handleClickOutside(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  protected handleToggle() {
    this.isOpen.update((isOpen) => !isOpen);
    if (!this.isOpen()) this.searchQuery.set('');
  }

  protected handleSelect(option: string) {
    this.valueChange.emit(option);
    this.isOpen.set(false);
  }
}
