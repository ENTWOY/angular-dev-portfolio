import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Project } from '../../../models/project.model';

/**
 * ProjectCard — Reusable card for displaying portfolio projects.
 * Built on Material Card with Tailwind layout and hover animations.
 */
@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-card class="group overflow-hidden rounded-xl border border-stone-200 dark:border-ink-600
                     hover:border-accent-400 dark:hover:border-accent-600
                     hover:shadow-lg transition-all duration-300
                     bg-white dark:bg-ink-700 h-full flex flex-col">
      <!-- Project image -->
      <div class="relative overflow-hidden aspect-video">
        <img [src]="project().imageUrl"
             [alt]="project().title"
             class="w-full h-full object-cover transition-transform duration-500
                    group-hover:scale-105"
             loading="lazy" />
        @if (project().featured) {
          <span class="absolute top-3 right-3 px-2 py-1 text-xs font-medium
                       bg-accent-500 text-stone-950 rounded-md">
            Featured
          </span>
        }
      </div>

      <mat-card-content class="p-5 flex-1 flex flex-col">
        <!-- Title -->
        <h3 class="text-lg font-semibold text-stone-800 dark:text-stone-100 mb-2">
          {{ project().title }}
        </h3>

        <!-- Description -->
        <p class="text-sm text-stone-500 dark:text-stone-400 leading-relaxed mb-4 flex-1">
          {{ project().description }}
        </p>

        <!-- Tech chips -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          @for (tech of project().technologies; track tech) {
            <span class="px-2 py-0.5 text-xs font-medium rounded-md
                         bg-stone-100 dark:bg-ink-600
                         text-stone-700 dark:text-stone-300">
              {{ tech }}
            </span>
          }
        </div>

        <!-- Action buttons -->
        <div class="flex items-center gap-2 pt-2 border-t border-stone-100 dark:border-ink-600">
          @if (project().githubUrl) {
            <a mat-button
               [href]="project().githubUrl"
               target="_blank"
               rel="noopener noreferrer"
               class="text-stone-700 dark:text-stone-300 text-sm">
              <i class="devicon-github-original text-base mr-1"></i>
              Source
            </a>
          }
          @if (project().liveUrl) {
            <a mat-button
               [href]="project().liveUrl"
               target="_blank"
               rel="noopener noreferrer"
               class="text-accent-600 dark:text-accent-400 text-sm">
              <mat-icon class="text-base mr-1">open_in_new</mat-icon>
              Live Demo
            </a>
          }
        </div>
      </mat-card-content>
    </mat-card>
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
