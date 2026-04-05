import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { MetaService } from '../../core/services/meta.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { SkillBadgeComponent } from '../../shared/components/skill-badge/skill-badge';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PROFILE } from '../../data/profile.data';
import { SKILLS } from '../../data/skills.data';
import { Skill } from '../../models/skill.model';

/**
 * About — Personal summary and skills grid.
 * Two-column layout on desktop: bio on left, skills on right.
 * Skills are grouped by category.
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeaderComponent, SkillBadgeComponent, AnimateOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-20 md:py-28">
      <div class="max-w-6xl mx-auto px-6">
        <app-section-header
          title="About Me"
          subtitle="A bit about who I am and what I do" />

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <!-- Bio (left column) -->
          <div class="lg:col-span-2"
               appAnimateOnScroll animationClass="animate-fade-in-up">
            <div class="flex items-center gap-4 mb-6">
              <img [src]="profile.avatarUrl"
                   [alt]="profile.name"
                   class="w-20 h-20 rounded-full object-cover border-2 border-accent-200 dark:border-accent-700"
                   loading="lazy" />
              <div>
                <h3 class="font-semibold text-stone-800 dark:text-stone-100">{{ profile.name }}</h3>
                <p class="text-sm text-accent-600 dark:text-accent-400">{{ profile.location }}</p>
              </div>
            </div>

            <p class="text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
              {{ profile.bio }}
            </p>

            <ul class="space-y-4">
              @for (highlight of profile.bioHighlights; track highlight.label) {
                <li class="flex items-start gap-3">
                  <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0"></span>
                  <p class="text-stone-600 dark:text-stone-300 leading-relaxed text-sm">
                    <strong class="text-stone-800 dark:text-stone-100 font-semibold">{{ highlight.label }}</strong>
                    — {{ highlight.description }}
                  </p>
                </li>
              }
            </ul>
          </div>

          <!-- Skills (right column) -->
          <div class="lg:col-span-3">
            @for (category of skillCategories; track category.key) {
              <div class="mb-8 last:mb-0"
                   appAnimateOnScroll animationClass="animate-fade-in-up">
                <h4 class="text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-4">
                  {{ category.label }}
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  @for (skill of category.skills; track skill.name) {
                    <app-skill-badge [skill]="skill" />
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent implements OnInit {
  readonly profile = PROFILE;
  private readonly meta = inject(MetaService);

  /** Skills grouped by category for display */
  readonly skillCategories: { key: string; label: string; skills: Skill[] }[] = [
    { key: 'frontend', label: 'Frontend', skills: SKILLS.filter(s => s.category === 'frontend') },
    { key: 'backend', label: 'Backend', skills: SKILLS.filter(s => s.category === 'backend') },
    { key: 'devops', label: 'DevOps', skills: SKILLS.filter(s => s.category === 'devops') },
    { key: 'tools', label: 'Tools', skills: SKILLS.filter(s => s.category === 'tools') },
  ];

  ngOnInit(): void {
    this.meta.updateMeta('About', 'Learn more about Kenji Tanaka — skills, experience, and philosophy.');
  }
}
