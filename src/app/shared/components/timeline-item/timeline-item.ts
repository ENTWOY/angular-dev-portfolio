import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Experience } from '../../../models/experience.model';

/**
 * TimelineItem — Vertical timeline entry for work experience.
 * Features a decorative dot-and-line connector with
 * clean vertical rhythm.
 */
@Component({
  selector: 'app-timeline-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative flex gap-6 pb-12 last:pb-0">
      <!-- Timeline connector -->
      <div class="flex flex-col items-center">
        <!-- Dot -->
        <div class="relative z-10 w-3.5 h-3.5 rounded-full bg-accent-500 border-4 border-stone-50 dark:border-ink-900
                    ring-2 ring-accent-200 dark:ring-accent-700 flex-shrink-0 mt-1.5">
        </div>
        <!-- Vertical line -->
        @if (!isLast()) {
          <div class="w-px flex-1 bg-stone-200 dark:bg-ink-600 mt-2"></div>
        }
      </div>

      <!-- Content -->
      <div class="flex-1 pb-2">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <div>
            <h3 class="text-lg font-semibold text-stone-800 dark:text-stone-100">
              {{ experience().role }}
            </h3>
            <p class="text-sm font-medium text-accent-600 dark:text-accent-400">
              {{ experience().company }}
            </p>
          </div>
          <span class="text-xs font-medium text-stone-400 dark:text-stone-500 whitespace-nowrap">
            {{ experience().period }}
          </span>
        </div>

        <p class="text-sm text-stone-500 dark:text-stone-400 leading-relaxed mb-3">
          {{ experience().description }}
        </p>

        <!-- Technologies used -->
        <div class="flex flex-wrap gap-1.5">
          @for (tech of experience().technologies; track tech) {
            <span class="px-2 py-0.5 text-xs font-medium rounded-md
                         bg-stone-100 dark:bg-ink-600
                         text-stone-600 dark:text-stone-300">
              {{ tech }}
            </span>
          }
        </div>
      </div>
    </div>
  `,
})
export class TimelineItemComponent {
  readonly experience = input.required<Experience>();
  readonly isLast = input<boolean>(false);
}
