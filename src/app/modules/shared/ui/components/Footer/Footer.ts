import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'footer[app-footer]',
  template: `
    <div class="footer__container">
      <p class="footer__text">&copy; PetProject Biblioteka ABE 2025</p>
    </div>
  `,
  styleUrl: './Footer.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'footer' },
})
export class Footer {}
