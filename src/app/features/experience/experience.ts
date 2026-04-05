import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { MetaService } from '../../core/services/meta.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { TimelineItemComponent } from '../../shared/components/timeline-item/timeline-item';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { EXPERIENCES } from '../../data/experience.data';

/**
 * Experience — Vertical timeline displaying work history.
 * Uses TimelineItem components with scroll-triggered animations
 * and clean vertical rhythm.
 */
@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeaderComponent, TimelineItemComponent, AnimateOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-20 md:py-28">
      <div class="max-w-3xl mx-auto px-6">
        <app-section-header
          title="Experience"
          subtitle="My professional journey and the teams I've worked with" />

        <div class="mt-4" appAnimateOnScroll animationClass="animate-fade-in-up">
          @for (exp of experiences; track exp.id; let last = $last) {
            <app-timeline-item [experience]="exp" [isLast]="last" />
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent implements OnInit {
  private readonly meta = inject(MetaService);
  readonly experiences = EXPERIENCES;

  ngOnInit(): void {
    this.meta.updateMeta('Experience', 'Work experience and professional history of Kenji Tanaka.');
  }
}
