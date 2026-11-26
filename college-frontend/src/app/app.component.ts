import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SiteInfoService } from './core/site-info.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
})
export class AppComponent {
  site = inject(SiteInfoService);
  menuOpen = signal(false);
  scrolled = signal(false);
  year = new Date().getFullYear();

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 20); }

  toggle() { this.menuOpen.update((v) => !v); }
  close() { this.menuOpen.set(false); }
}
