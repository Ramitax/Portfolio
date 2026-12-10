import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit } from '@angular/core';
import { TPipe } from '../../shared/pipes/t.pipe';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../data/content.service';
import { SeoService } from '../../core/seo.service';
import { config } from '../../config';

/**
 * Post detail and tag listing (ports of templates/post.js and templates/tag.js).
 * Route input comes from withComponentInputBinding (path segment).
 */
@Component({
  selector: 'app-post-or-tag',
  imports: [RouterLink, TPipe],
  templateUrl: 'post-tag.html',
  styleUrl: 'post-tag.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostTag implements OnInit {
  readonly routes = config.routes;
  /** Route segment after /pensieve/ for posts, or tag slug under /pensieve/tags/. */
  readonly slug = input<string>('');
  readonly tagSlug = input<string>('');

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly post = computed(() =>
    this.tagSlug() ? undefined : this.content.postBySlug(`pensieve/${this.slug()}`),
  );

  readonly tag = computed(() =>
    this.tagSlug()
      ? this.content.tags.find((t) => t.slug === this.tagSlug()) ?? null
      : null,
  );

  readonly tagPosts = computed(() =>
    this.tag() ? this.content.postsByTag(this.tag()!.slug) : [],
  );

  ngOnInit(): void {
    const post = this.post();
    if (post) {
      this.seo.setSeo({ title: post.title, description: post.description, path: post.slug });
    } else if (this.tag()) {
      this.seo.setSeo({ title: `Tagged: #${this.tag()!.name}`, path: `pensieve/tags/${this.tag()!.slug}` });
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  tagSlugFor(tag: string): string {
    return this.content.tagSlug(tag);
  }
}
