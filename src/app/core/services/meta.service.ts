import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

/**
 * MetaService — Singleton service for dynamic SEO meta tag management.
 * Each feature page calls updateMeta() on init to set page-specific
 * title and description for search engines.
 */
@Injectable({ providedIn: 'root' })
export class MetaService {
  private readonly defaultTitle = 'Kenji Tanaka — Full Stack Developer';
  private readonly defaultDescription =
    'Portfolio of Kenji Tanaka — Full Stack Developer specializing in Angular, TypeScript, and modern web architecture.';

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
  ) {}

  /** Update document title and meta description */
  updateMeta(title?: string, description?: string): void {
    this.titleService.setTitle(title ? `${title} | ${this.defaultTitle}` : this.defaultTitle);
    this.metaService.updateTag({
      name: 'description',
      content: description ?? this.defaultDescription,
    });
  }
}
