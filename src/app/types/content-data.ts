import { FeaturedProject } from './featured-project';
import { Job } from './job';
import { Post } from './post';
import { Project } from './project';
import { Tag } from './tag';

export interface ContentData {
  jobs: Job[];
  featured: FeaturedProject[];
  projects: Project[];
  posts: Post[];
  tags: Tag[];
}
