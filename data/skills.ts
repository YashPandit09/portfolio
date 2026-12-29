// Keep these groups short enough to scan without a legend.
export const skillGroups = [
  {
    title: 'AI & machine learning',
    icon: 'model',
    skills: ['PyTorch', 'TensorFlow', 'LightGBM', 'reinforcement learning', 'LLM integration', 'AI agents'],
  },
  {
    title: 'Languages',
    icon: 'code',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C/C++', 'Solidity'],
  },
  {
    title: 'Web development',
    icon: 'web',
    skills: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Flask', 'Three.js', 'WebSockets'],
  },
  {
    title: 'Data & databases',
    icon: 'data',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Pandas', 'NumPy'],
  },
  {
    title: 'Cloud & deployment',
    icon: 'cloud',
    skills: ['AWS', 'Docker', 'Vercel', 'Render', 'Git', 'GitHub'],
  },
  {
    title: 'Blockchain & IoT',
    icon: 'hardware',
    skills: ['Smart contracts', 'zk-SNARKs', 'Arduino', 'infrared sensors', 'relay control'],
  },
] as const;
