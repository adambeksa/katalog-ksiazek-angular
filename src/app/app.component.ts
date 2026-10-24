import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './modules/shared/ui/components/Header/Header';
import { Footer } from './modules/shared/ui/components/Footer/Footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="layout">
      <header app-header></header>
      <main class="layout__container">
        <router-outlet />
      </main>
      <footer app-footer></footer>
    </div>
  `,
  styleUrl: '../styles/layout.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
