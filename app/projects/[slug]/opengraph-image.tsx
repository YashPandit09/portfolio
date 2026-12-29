import { ImageResponse } from 'next/og';
import { projects, projectNumber } from '@/data/projects';
import { SITE } from '@/lib/site';

export const alt = 'Project — Yash Pandit';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#faf9f5',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', color: '#485650', fontSize: 26, letterSpacing: 2 }}>
          <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 6, background: '#205a49', marginRight: 16 }} />
          {project ? `PROJECT ${projectNumber(index)}` : 'PROJECT'}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', color: '#182d26', fontSize: 72, lineHeight: 1.06, letterSpacing: -2 }}>
            {project ? project.title : 'Project'}
          </div>
          <div style={{ display: 'flex', color: '#485650', fontSize: 40, letterSpacing: -1, marginTop: 20 }}>
            {project ? project.tagline : ''}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            color: '#606e65',
            fontSize: 26,
            borderTop: '1px solid #dbded5',
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex' }}>{SITE.name}</div>
          <div style={{ display: 'flex' }}>{project ? project.stack.slice(0, 4).join('  /  ') : ''}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
