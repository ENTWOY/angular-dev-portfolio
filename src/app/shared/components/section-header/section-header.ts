import { Component, ChangeDetectionStrategy, input } from '@angular/core';

/**
 * SectionHeader — Reusable section heading with decorative accent line.
 * Uses Noto Serif JP for an elegant, Asian-inspired look.
 */
@Component({
  selector: 'app-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-12 text-center">
      <h2 class="font-serif text-3xl md:text-4xl font-medium text-stone-800 dark:text-stone-100 tracking-tight">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-3 text-stone-500 dark:text-stone-400 text-base max-w-lg mx-auto">
          {{ subtitle() }}
        </p>
      }
      <!-- Decorative accent line -->
      <div class="mt-5 flex justify-center">
        <div class="w-12 h-0.5 bg-accent-500 rounded-full"></div>
      </div>
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
