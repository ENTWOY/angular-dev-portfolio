import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MetaService } from '../../core/services/meta.service';
import { PROFILE } from '../../data/profile.data';

/**
 * Home — Hero section with name, role, tagline, and CTAs.
 * Features staggered entrance animations and a subtle
 * decorative background element.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">

      <!-- Decorative background elements -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <!-- Large circle -->
        <div class="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full
                    bg-accent-100 dark:bg-accent-700 opacity-20 dark:opacity-5
                    animate-float blur-3xl">
        </div>
        <!-- Small accent dot -->
        <div class="absolute bottom-1/4 left-1/4 w-48 h-48 rounded-full
                    bg-stone-200 dark:bg-ink-600 opacity-40 dark:opacity-20
                    animate-float blur-2xl"
             style="animation-delay: 2s;">
        </div>
      </div>

      <!-- Hero content -->
      <div class="relative z-10 max-w-3xl mx-auto px-6 text-center">

        <!-- Greeting -->
        <p class="text-sm font-medium text-accent-500 tracking-widest uppercase mb-4
                  animate-fade-in">
          こんにちは — Hello
        </p>

        <!-- Name -->
        <h1 class="font-serif text-5xl sm:text-6xl md:text-7xl font-medium
                   text-stone-900 dark:text-stone-50 tracking-tight leading-tight
                   animate-fade-in-up delay-100">
          {{ profile.name }}
        </h1>

        <!-- Role -->
        <p class="mt-4 text-xl sm:text-2xl text-stone-500 dark:text-stone-400 font-light
                  animate-fade-in-up delay-200">
          {{ profile.role }}
        </p>

        <!-- Tagline -->
        <p class="mt-6 text-base text-stone-500 dark:text-stone-500 max-w-md mx-auto leading-relaxed
                  animate-fade-in-up delay-300">
          {{ profile.tagline }}
        </p>

        <!-- CTAs -->
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4
                    animate-fade-in-up delay-500">
          <a mat-flat-button
             routerLink="/projects"
             class="!rounded-lg !px-8 !py-2 !text-sm !font-medium
                    !bg-accent-500 !text-stone-950
                    hover:!bg-accent-400 !transition-colors">
            <mat-icon class="mr-1 text-base">work</mat-icon>
            View Projects
          </a>
          <a mat-stroked-button
             routerLink="/contact"
             class="!rounded-lg !px-8 !py-2 !text-sm !font-medium
                    !border-stone-400 dark:!border-ink-500
                    !text-stone-700 dark:!text-stone-300
                    hover:!border-accent-400 hover:!text-accent-600
                    !transition-colors">
            <mat-icon class="mr-1 text-base">mail</mat-icon>
            Get in Touch
          </a>
        </div>

        <!-- Scroll indicator -->
        <div class="mt-20 animate-fade-in delay-700">
          <div class="flex flex-col items-center gap-2 text-stone-400 dark:text-stone-600">
            <span class="text-xs tracking-widest uppercase">Scroll</span>
            <mat-icon class="animate-bounce text-sm">expand_more</mat-icon>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomeComponent implements OnInit {
  readonly profile = PROFILE;
  private readonly meta = inject(MetaService);

  ngOnInit(): void {
    this.meta.updateMeta();
  }
}
