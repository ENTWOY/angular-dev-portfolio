import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PROFILE } from '../../data/profile.data';

/**
 * Footer — Minimal footer with copyright and social links.
 * Uses Tailwind for layout, kept intentionally sparse
 * to maintain the minimalist aesthetic.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-stone-200 dark:border-ink-700 bg-stone-50 dark:bg-ink-900 transition-colors duration-300">
      <div class="max-w-6xl mx-auto px-6 py-12">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">

          <!-- Left: branding -->
          <div class="flex items-center gap-2">
            <span class="text-accent-500 text-lg font-bold">鍵</span>
            <span class="font-serif text-stone-700 dark:text-stone-300">
              Kenji Tanaka
            </span>
          </div>

          <!-- Center: tagline -->
          <p class="text-sm text-stone-400 dark:text-stone-500 text-center max-w-sm">
            {{ profile.tagline }}
          </p>

          <!-- Right: social links -->
          <div class="flex items-center gap-4">
            @for (link of profile.socialLinks; track link.name) {
              <a [href]="link.url"
                 target="_blank"
                 rel="noopener noreferrer"
                 [attr.aria-label]="link.name"
                 class="text-stone-400 dark:text-stone-500
                        hover:text-accent-500 dark:hover:text-accent-400
                        transition-colors duration-200">
                @if (link.iconType === 'devicon') {
                  <i [class]="link.icon + ' text-xl'"></i>
                } @else {
                  <span class="material-icons-outlined text-xl">{{ link.icon }}</span>
                }
              </a>
            }
          </div>
        </div>

        <!-- Copyright -->
        <div class="mt-8 pt-6 border-t border-stone-100 dark:border-ink-700 text-center">
          <p class="text-xs text-stone-400 dark:text-stone-600">
            &copy; {{ currentYear }} Kenji Tanaka. Built with Angular &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly profile = PROFILE;
  readonly currentYear = new Date().getFullYear();
}
