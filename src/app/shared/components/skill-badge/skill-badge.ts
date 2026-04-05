import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Skill } from '../../../models/skill.model';
import { MatIconModule } from '@angular/material/icon';

/**
 * SkillBadge — Compact badge displaying a skill name,
 * proficiency bar, and optional icon. Hover shows a subtle lift.
 */
@Component({
  selector: 'app-skill-badge',
  standalone: true,
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="group flex items-center gap-3 px-4 py-3 rounded-xl
                bg-white dark:bg-ink-700
                border border-stone-200 dark:border-ink-600
                hover:border-accent-400 dark:hover:border-accent-600
                hover:shadow-sm
                transition-all duration-200 cursor-default">
      <!-- Icon -->
      @if (skill().icon) {
        @if (skill().iconType === 'devicon') {
          <i [class]="skill().icon + ' text-2xl text-accent-500 opacity-70 group-hover:opacity-100 transition-opacity'"></i>
        } @else {
          <mat-icon class="text-accent-500 text-xl opacity-70 group-hover:opacity-100 transition-opacity">
            {{ skill().icon }}
          </mat-icon>
        }
      }

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between mb-1">
          <span class="text-sm font-medium text-stone-700 dark:text-stone-200 truncate">
            {{ skill().name }}
          </span>
          <span class="text-xs text-stone-400 dark:text-stone-500 ml-2">
            {{ skill().level }}%
          </span>
        </div>
        <!-- Proficiency bar -->
        <div class="h-1 bg-stone-100 dark:bg-ink-500 rounded-full overflow-hidden">
          <div class="h-full bg-accent-500 rounded-full transition-all duration-700 ease-out"
               [style.width.%]="skill().level">
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SkillBadgeComponent {
  readonly skill = input.required<Skill>();
}
