'use client';

import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';

export default function EngineerSchema({ url }: { url: string }) {
  if (usePathname() === '/person') return null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url,
    jobTitle: 'AI Engineer & Full-Stack Developer',
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Universal AI University' },
    sameAs: [SITE.github, SITE.linkedin],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
