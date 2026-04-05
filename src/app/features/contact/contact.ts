import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MetaService } from '../../core/services/meta.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PROFILE } from '../../data/profile.data';

/**
 * Contact — Reactive contact form with validation and social links.
 * Uses Angular Material form fields with Tailwind layout.
 * Simulates form submission with a snackbar notification.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    SectionHeaderComponent,
    AnimateOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="py-20 md:py-28">
      <div class="max-w-4xl mx-auto px-6">
        <app-section-header
          title="Get in Touch"
          subtitle="Have a question or want to work together? Let's connect." />

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <!-- Contact form -->
          <div class="lg:col-span-3"
               appAnimateOnScroll animationClass="animate-fade-in-up">
            <form [formGroup]="contactForm"
                  (ngSubmit)="onSubmit()"
                  class="space-y-6">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Name</mat-label>
                <input matInput formControlName="name" placeholder="Your name" class="!px-4 !py-3">
                @if (contactForm.get('name')?.hasError('required') && contactForm.get('name')?.touched) {
                  <mat-error>Name is required</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Email</mat-label>
                <input matInput formControlName="email" type="email" placeholder="your.email&#64;example.com" class="!px-4 !py-3">
                @if (contactForm.get('email')?.hasError('required') && contactForm.get('email')?.touched) {
                  <mat-error>Email is required</mat-error>
                }
                @if (contactForm.get('email')?.hasError('email') && contactForm.get('email')?.touched) {
                  <mat-error>Please enter a valid email</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Message</mat-label>
                <textarea matInput formControlName="message"
                          rows="5" placeholder="Tell me about your project or idea..."
                          class="!p-4"></textarea>
                @if (contactForm.get('message')?.hasError('required') && contactForm.get('message')?.touched) {
                  <mat-error>Message is required</mat-error>
                }
                @if (contactForm.get('message')?.hasError('minlength') && contactForm.get('message')?.touched) {
                  <mat-error>Message must be at least 10 characters</mat-error>
                }
              </mat-form-field>

              <div class="pt-2">
                <button mat-flat-button
                        type="submit"
                        [disabled]="contactForm.invalid || submitted()"
                        class="!rounded-lg !px-8 !py-2.5 !text-sm !font-medium
                               !bg-accent-500 !text-stone-950
                               hover:!bg-accent-400 !transition-colors
                               disabled:!opacity-50 disabled:!cursor-not-allowed">
                  <span class="flex items-center gap-2">
                    @if (submitted()) {
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] !leading-none">check</mat-icon>
                      Sent!
                    } @else {
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] !leading-none">send</mat-icon>
                      Send Message
                    }
                  </span>
                </button>
              </div>
            </form>
          </div>

          <!-- Contact info & social links -->
          <div class="lg:col-span-2"
               appAnimateOnScroll animationClass="animate-fade-in-up">
            <div class="space-y-8">
              <!-- Email -->
              <div>
                <h4 class="text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-3">
                  Email
                </h4>
                <a [href]="'mailto:' + profile.email"
                   class="text-stone-700 dark:text-stone-300 hover:text-accent-500 transition-colors text-sm font-medium">
                  {{ profile.email }}
                </a>
              </div>

              <!-- Location -->
              <div>
                <h4 class="text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-3">
                  Location
                </h4>
                <p class="text-stone-700 dark:text-stone-300 text-sm">
                  {{ profile.location }}
                </p>
              </div>

              <!-- Social links -->
              <div>
                <h4 class="text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-4">
                  Connect
                </h4>
                <div class="flex flex-col gap-3">
                  @for (link of profile.socialLinks; track link.name) {
                    <a [href]="link.url"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="flex items-center gap-3 text-sm text-stone-700 dark:text-stone-400
                              hover:text-accent-500 dark:hover:text-accent-400 transition-colors group">
                      @if (link.iconType === 'devicon') {
                        <i [class]="link.icon + ' text-lg group-hover:scale-110 transition-transform'"></i>
                      } @else {
                        <span class="material-icons-outlined text-lg group-hover:scale-110 transition-transform">
                          {{ link.icon }}
                        </span>
                      }
                      {{ link.name }}
                    </a>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent implements OnInit {
  private readonly meta = inject(MetaService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly profile = PROFILE;
  readonly submitted = signal(false);

  /** Reactive contact form with validation rules */
  readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.meta.updateMeta('Contact', 'Get in touch with Kenji Tanaka for collaboration, freelance, or inquiries.');
  }

  /** Simulate form submission */
  onSubmit(): void {
    if (this.contactForm.valid) {
      this.submitted.set(true);
      this.snackBar.open('Message sent successfully! I\'ll get back to you soon.', 'Close', {
        duration: 4000,
        panelClass: ['snackbar-success'],
      });

      // Reset after delay
      setTimeout(() => {
        this.contactForm.reset();
        this.submitted.set(false);
      }, 3000);
    }
  }
}
