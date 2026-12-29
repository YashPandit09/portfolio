// Use the deployed origin for canonical links, sitemaps and sharing images.
// A custom domain can override Amplify's assigned URL at build time.
export const SITE_URL = new URL(
  process.env.SITE_URL || process.env.AMPLIFY_APP_URL || 'https://yashpandit.dev'
).origin;

/**
 * What you're looking for, shown underneath the introduction,
 * e.g. 'Open to AI/ML internships · Summer 2027'. Leave null to hide it.
 */
export const AVAILABILITY: string | null = null;

export const SITE = {
  name: 'Yash Pandit',
  title: 'Yash Pandit — AI Engineer & Full-Stack Developer',
  description:
    'Yash Pandit is an AI engineer and full-stack developer studying AI and machine learning at Universal AI University. Explore his work in market research, agriculture and financial news.',
  email: 'yash.pandit@universalai.in',
  github: 'https://github.com/YashPandit09',
  linkedin: 'https://www.linkedin.com/in/yashpandit09/',
} as const;
