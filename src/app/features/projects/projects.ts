import { Component, ChangeDetectionStrategy, OnInit, inject, signal, computed } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MetaService } from '../../core/services/meta.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PROJECTS } from '../../data/projects.data';
import { Project } from '../../models/project.model';

/**
 * Projects — Responsive grid of project cards with optional filtering.
 * Uses Material chips for category filters and Tailwind grid for layout.
 */
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    MatChipsModule,
    SectionHeaderComponent,
    ProjectCardComponent,
    AnimateOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-20 md:py-28">
      <div class="max-w-6xl mx-auto px-6">
        <app-section-header
          title="Projects"
          subtitle="A selection of work I've built and contributed to" />

        <!-- Category filter chips -->
        <div class="flex flex-wrap justify-center gap-2 mb-12"
             appAnimateOnScroll animationClass="animate-fade-in">
          @for (cat of categories; track cat) {
            <button (click)="activeCategory.set(cat)"
                    [class]="cat === activeCategory()
                      ? 'px-4 py-1.5 text-sm font-medium rounded-full bg-accent-500 text-stone-950 transition-all duration-200'
                      : 'px-4 py-1.5 text-sm font-medium rounded-full bg-stone-100 dark:bg-ink-600 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-ink-500 transition-all duration-200'">
              {{ cat }}
            </button>
          }
        </div>

        <!-- Project grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (project of filteredProjects(); track project.id) {
            <div appAnimateOnScroll animationClass="animate-fade-in-up">
              <app-project-card [project]="project" />
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly allProjects = PROJECTS;

  readonly categories = ['All', 'Frontend', 'Backend', 'Full Stack', 'DevOps'];
  readonly activeCategory = signal('All');

  /** Computed filtered project list based on active category */
  readonly filteredProjects = computed<Project[]>(() => {
    const cat = this.activeCategory();
    if (cat === 'All') return this.allProjects;

    const categoryMap: Record<string, string> = {
      'Frontend': 'frontend',
      'Backend': 'backend',
      'Full Stack': 'fullstack',
      'DevOps': 'devops',
    };

    return this.allProjects.filter(p => p.category === categoryMap[cat]);
  });

  ngOnInit(): void {
    this.meta.updateMeta('Projects', 'Explore portfolio projects by Kenji Tanaka — Angular, TypeScript, and full-stack applications.');
  }
}
