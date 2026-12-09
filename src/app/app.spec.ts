import { TestBed } from '@angular/core/testing';
import { ContentService } from './data/content.service';
import { config } from './config';
import { contentServerRoutes } from './data/routes.server.generated';

describe('ContentService', () => {
  let service: ContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentService);
  });

  it('loads jobs sorted by date descending', () => {
    const jobs = service.jobs;
    expect(jobs.length).toBeGreaterThan(0);
    for (let i = 1; i < jobs.length; i++) {
      expect(new Date(jobs[i - 1].date).getTime()).toBeGreaterThanOrEqual(
        new Date(jobs[i].date).getTime(),
      );
    }
  });

  it('filters drafts out of posts', () => {
    expect(service.posts.some((p) => p.slug.includes('markdown-playground'))).toBe(false);
  });

  it('finds a post by slug', () => {
    const post = service.postBySlug('pensieve/dark-mode-toggle');
    expect(post).toBeDefined();
    expect(post!.title).toBe('Dark Mode Toggle');
  });

  it('maps tag names to kebab-case slugs (lodash-compatible)', () => {
    const tag = service.tags[0];
    expect(service.tagSlug(tag.name)).toBe(tag.slug);
    expect(tag.slug).not.toMatch(/[A-Z_\s]/);
  });

  it('returns posts for an existing tag slug', () => {
    const tag = service.tags.find((t) => t.count > 0)!;
    const posts = service.postsByTag(tag.slug);
    expect(posts.length).toBe(tag.count);
  });

  it('exposes home projects without showInProjects=false', () => {
    expect(service.homeProjects.every((p) => p.showInProjects)).toBe(true);
    expect(service.allProjects.length).toBeGreaterThanOrEqual(service.homeProjects.length);
  });

  it('generates a prerender route for every post and tag', () => {
    const postRoutes = contentServerRoutes.filter((r) => r.path.startsWith('pensieve/') && !r.path.startsWith('pensieve/tags'));
    const tagRoutes = contentServerRoutes.filter((r) => r.path.startsWith('pensieve/tags/'));
    expect(postRoutes.length).toBe(service.posts.length);
    expect(tagRoutes.length).toBe(service.tags.length);
  });

  it('keeps personal data centralized in config', () => {
    expect(config.email).toContain('@');
    expect(config.navLinks.length).toBe(4);
    expect(config.socialMedia.length).toBe(5);
  });
});
