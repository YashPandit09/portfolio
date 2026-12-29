export interface Entry {
  meta: string;
  title: string;
  org?: string;
  desc?: string;
  projects?: string[];
  logo?: { src: string; width: number; height: number };
  icon?: 'school' | 'team' | 'award';
}

export const experience: Entry[] = [
  {
    meta: '3 months',
    title: 'AI Enablement Intern',
    org: 'Adler’s Den',
    desc: 'Built a dashboard to compare products with competitors. It cut the time needed to benchmark a product from two or three days to under 30 seconds.',
    projects: ['ai-product-intelligence'],
    logo: { src: '/logos/AdlersDen.png', width: 1872, height: 910 },
  },
  {
    meta: '2 months',
    title: 'Software Developer Intern',
    org: 'Bluestock Fintech',
    desc: 'Used Python and Excel to organize financial data, research market trends and prepare company performance reports.',
    logo: { src: '/logos/bluestock.webp', width: 512, height: 512 },
  },
];

export const education: Entry[] = [
  {
    meta: 'Expected 2028',
    title: 'Universal AI University',
    org: 'B.Tech in Artificial Intelligence and Machine Learning',
    logo: { src: '/logos/uai.png', width: 447, height: 447 },
  },
  {
    meta: 'Completed 2024',
    title: 'Amber International School',
    org: 'Class 12',
    icon: 'school',
  },
];

export const achievements: Entry[] = [
  {
    meta: 'University club',
    title: 'Head of Operations',
    desc: 'I coordinate events and hackathons for the university’s technical club.',
    icon: 'team',
  },
  {
    meta: 'School',
    title: 'House Captain & Scholastic Head',
    desc: 'Led house activities, organized academic events and mentored younger students.',
    icon: 'award',
  },
  {
    meta: 'edX',
    title: 'Verified certificates',
    desc: 'AI Chatbots without Programming, Introduction to Cloud Computing and AI for Everyone.',
    logo: { src: '/logos/edx.png', width: 600, height: 600 },
  },
];
