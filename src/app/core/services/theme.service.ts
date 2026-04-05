import { Injectable, signal, effect } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

/**
 * ThemeService — Signal-based dark/light mode toggle.
 * Persists user preference to localStorage and applies
 * the `.dark` class to the document root element.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'portfolio-theme';

  /** Current dark mode state as a signal */
  readonly isDark = signal<boolean>(this.getInitialTheme());

  constructor() {
    // Apply theme class whenever the signal changes
    effect(() => {
      const html = this.document.documentElement;
      if (this.isDark()) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
      localStorage.setItem(this.storageKey, this.isDark() ? 'dark' : 'light');
    });
  }

  /** Toggle between dark and light mode */
  toggle(): void {
    this.isDark.set(!this.isDark());
  }

  /** Determine initial theme from localStorage or system preference */
  private getInitialTheme(): boolean {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      return stored === 'dark';
    }
    // Default to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
