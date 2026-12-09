// Personal data, links and site-wide settings.
// Replace the values in this file and the Markdown under content/ to make it yours.
export const config = {
  // Site
  siteTitle: 'Brittany Chiang',
  siteUrl: 'https://brittanychiang.com',
  siteDescription:
    'Brittany Chiang is a software engineer who specializes in building (and occasionally designing) exceptional digital experiences.',
  ogImage: '/og.png',
  twitterHandle: '@bchiang7',

  // Contact
  email: 'brittany.chiang@gmail.com',
  resumeUrl: '/resume.pdf',

  // GitHub repo shown in the footer (stars/forks)
  githubRepo: { owner: 'bchiang7', repo: 'v4' },

  socialMedia: [
    { name: 'GitHub', url: 'https://github.com/bchiang7' },
    { name: 'Instagram', url: 'https://www.instagram.com/bchiang7' },
    { name: 'Twitter', url: 'https://twitter.com/bchiang7' },
    { name: 'Linkedin', url: 'https://www.linkedin.com/in/bchiang7' },
    { name: 'Codepen', url: 'https://codepen.io/bchiang7' },
  ] as const,

  navLinks: [
    { label: 'About', url: '/#about' },
    { label: 'Experience', url: '/#jobs' },
    { label: 'Work', url: '/#projects' },
    { label: 'Contact', url: '/#contact' },
  ] as const,

  // Colors used by the manifest and SEO meta tags
  themeColor: '#0a192f',
  backgroundColor: '#020c1b',

  // Optional analytics: set a provider + id to enable; no tracking by default
  analytics: { provider: 'none' as 'none' | 'goatcounter' | 'umami' | 'ga4', id: '' },
};

export type Config = typeof config;
