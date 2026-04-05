import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../core/services/theme.service';
import { PROFILE } from '../../data/profile.data';

/** Navigation link definition */
interface NavLink {
  label: string;
  path: string;
  icon: string;
}

/**
 * Navbar — Fixed-top navigation with glassmorphism effect.
 * Features responsive mobile menu, dark mode toggle,
 * and active route highlighting.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 glass border-b border-stone-200 dark:border-ink-700 transition-all duration-300">
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <!-- Logo / Name -->
        <a routerLink="/" class="flex items-center gap-2 group">
          <span class="text-accent-500 text-xl font-bold transition-transform duration-300 group-hover:scale-110">鍵</span>
          <span class="font-serif text-lg font-medium text-stone-800 dark:text-stone-100 tracking-tight">
            Kenji<span class="text-accent-500">.</span>
          </span>
        </a>

        <!-- Desktop Nav Links -->
        <div class="hidden md:flex items-center h-full gap-1">
          @for (link of navLinks; track link.path) {
            <a [routerLink]="link.path"
               routerLinkActive="!text-accent-500 !border-accent-500"
               [routerLinkActiveOptions]="{ exact: link.path === '/' }"
               class="px-4 h-full flex items-center border-b-2 border-transparent
                      text-sm font-medium text-stone-600 dark:text-stone-300
                      hover:text-accent-500 hover:border-accent-500
                      transition-all duration-200">
              {{ link.label }}
            </a>
          }

          <!-- Dark mode toggle -->
          <button mat-icon-button
                  (click)="themeService.toggle()"
                  class="flex items-center justify-center
                         text-stone-500 dark:text-stone-400
                         hover:text-accent-500 transition-colors mb-2"
                  aria-label="Toggle dark mode">
            <mat-icon>{{ themeService.isDark() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
        </div>

        <!-- Mobile menu button -->
        <div class="flex md:hidden items-center gap-1">
          <button mat-icon-button
                  (click)="themeService.toggle()"
                  class="text-stone-500 dark:text-stone-400"
                  aria-label="Toggle dark mode">
            <mat-icon>{{ themeService.isDark() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
          <button mat-icon-button
                  (click)="mobileMenuOpen.set(!mobileMenuOpen())"
                  aria-label="Toggle menu"
                  class="text-stone-600 dark:text-stone-300">
            <mat-icon>{{ mobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      <!-- Mobile menu dropdown -->
      @if (mobileMenuOpen()) {
        <div class="md:hidden border-t border-stone-200 dark:border-ink-600 animate-fade-in-down">
          <div class="flex flex-col px-6 py-4 gap-1">
            @for (link of navLinks; track link.path) {
              <a [routerLink]="link.path"
                 routerLinkActive="text-accent-500 bg-stone-100 dark:bg-ink-600"
                 [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                 (click)="mobileMenuOpen.set(false)"
                 class="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                        text-stone-600 dark:text-stone-300
                        hover:bg-stone-100 dark:hover:bg-ink-600
                        transition-all duration-200">
                <mat-icon class="text-base">{{ link.icon }}</mat-icon>
                {{ link.label }}
              </a>
            }
          </div>
        </div>
      }
    </nav>
  `,
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);
  readonly mobileMenuOpen = signal(false);
  readonly profile = PROFILE;

  readonly navLinks: NavLink[] = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'About', path: '/about', icon: 'person' },
    { label: 'Projects', path: '/projects', icon: 'work' },
    { label: 'Experience', path: '/experience', icon: 'timeline' },
    { label: 'Contact', path: '/contact', icon: 'mail' },
  ];
}
