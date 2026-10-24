import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { TranslatePipe } from '../../../../../i18n';
import type { IAudioFormat, IProduct } from '../../../domain/interfaces/IProduct.interface';

type FormatValue = string | IAudioFormat[];

@Component({
  selector: 'app-download-modal',
  imports: [TranslatePipe],
  template: `
    @if (formatsToDisplay()) {
      <div class="download-modal" (click)="handleClose()">
        <div class="download-modal__content" (click)="$event.stopPropagation()">
          <button class="download-modal__close" (click)="handleClose()">&times;</button>

          @if (!selectedFormat()) {
            <h2>{{ title() || ('downloadModal.title' | t) }}</h2>
            <p>
              {{ 'downloadModal.book' | t }} <strong>{{ product().name }}</strong>
            </p>

            <div class="download-modal__formats-list">
              @for (format of availableFormats(); track format[0]) {
                <a
                  [attr.href]="isFileList(format[1]) ? '#' : format[1]"
                  [attr.target]="isFileList(format[1]) ? null : '_blank'"
                  [attr.rel]="isFileList(format[1]) ? null : 'noopener noreferrer'"
                  class="download-modal__format-link"
                  (click)="handleFormatClick(format[0], format[1], $event)"
                >
                  {{ 'downloadModal.download' | t: { format: format[0].toUpperCase() } }}
                </a>
              } @empty {
                <p class="download-modal__no-formats">
                  {{ 'downloadModal.noFormats' | t }}
                </p>
              }
            </div>
          } @else {
            <div class="download-modal__header-actions">
              <button class="download-modal__back-button" (click)="handleBack()">
                {{ 'downloadModal.back' | t }}
              </button>
              <h2>
                {{ 'downloadModal.format' | t: { format: selectedFormat()!.key.toUpperCase() } }}
              </h2>
            </div>
            <p>{{ 'downloadModal.selectFile' | t }}</p>
            <div class="download-modal__files-list">
              @for (file of selectedFormat()!.files; track $index) {
                <a
                  [href]="file.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="download-modal__file-link"
                >
                  <span class="download-modal__file-name">{{ file.name }}</span>
                </a>
              }
            </div>
          }
        </div>
      </div>
    }
  `,
  styleUrl: './DownloadModal.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DownloadModal {
  readonly product = input.required<IProduct>();
  readonly title = input<string>();
  readonly formats = input<Record<string, FormatValue>>();

  readonly close = output<void>();

  protected readonly selectedFormat = signal<{ key: string; files: IAudioFormat[] } | null>(null);

  protected readonly formatsToDisplay = computed(
    () => this.formats() || (this.product() && this.product().formats),
  );

  protected readonly availableFormats = computed(() => {
    const formats = this.formatsToDisplay();
    if (!formats) return [];

    return Object.entries(formats).filter(([, val]) => {
      if (Array.isArray(val)) return val.length > 0;
      return !!val;
    });
  });

  protected isFileList(val: FormatValue): val is IAudioFormat[] {
    return Array.isArray(val);
  }

  protected handleFormatClick(key: string, val: FormatValue, e: Event) {
    if (Array.isArray(val)) {
      e.preventDefault();
      this.selectedFormat.set({ key, files: val });
    }
  }

  protected handleBack() {
    this.selectedFormat.set(null);
  }

  protected handleClose() {
    this.close.emit();
  }
}
