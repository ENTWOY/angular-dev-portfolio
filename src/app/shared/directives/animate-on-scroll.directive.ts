import {
  Directive,
  ElementRef,
  input,
  afterNextRender,
  DestroyRef,
  inject,
} from '@angular/core';

/**
 * AnimateOnScroll — Directive that uses IntersectionObserver
 * to apply an animation class when the element enters the viewport.
 *
 * Usage: <div appAnimateOnScroll animationClass="animate-fade-in-up">
 */
@Directive({
  selector: '[appAnimateOnScroll]',
  standalone: true,
})
export class AnimateOnScrollDirective {
  /** CSS animation class to apply when element enters viewport */
  readonly animationClass = input<string>('animate-fade-in-up');

  /** IntersectionObserver threshold (0–1) */
  readonly threshold = input<number>(0.1);

  private readonly el = inject(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const element = this.el.nativeElement as HTMLElement;

      // Start invisible
      element.style.opacity = '0';

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              element.style.opacity = '';
              element.classList.add(this.animationClass());
              observer.unobserve(element);
            }
          });
        },
        { threshold: this.threshold() },
      );

      observer.observe(element);

      // Cleanup on destroy
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
