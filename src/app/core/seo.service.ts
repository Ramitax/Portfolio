import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { config } from '../config';

/**
 * SEO service (port of head.js / react-helmet): title, description,
 * Open Graph, Twitter cards and canonical URL.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  setSeo(options: { title?: string; description?: string; path?: string; image?: string }): void {
    const title = options.title
      ? `${options.title} | ${config.siteTitle}`
      : `${config.siteTitle} | Software Engineer`;
    const description = options.description ?? config.siteDescription;
    const path = options.path ?? '';
    const url = `${config.siteUrl}/${path.replace(/^\//, '')}`;
    const image = options.image ?? config.ogImage;

    this.title.setTitle(title);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    // canonical link: DOM access is browser-only (domino, the server DOM
    // shim, throws NotYetImplemented on some operations)
    if (isPlatformBrowser(this.platformId)) {
      let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = this.document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        this.document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
    }
  }

  /** JSON-LD Person schema (added improvement; source had none). */
  setPersonJsonLd(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.document.querySelector('script#person-jsonld')) return;
    const script = this.document.createElement('script');
    script.id = 'person-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: config.siteTitle,
      url: config.siteUrl,
      email: `mailto:${config.email}`,
      sameAs: config.socialMedia.map((s) => s.url),
    });
    this.document.head.appendChild(script);
  }
}
