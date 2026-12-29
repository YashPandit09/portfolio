import { ImageResponse } from 'next/og';
import { SITE, SITE_URL } from '@/lib/site';
import { Monogram } from '@/components/Icons';

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{
      ...size, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      background: '#faf9f5', color: '#182d26', padding: '72px 80px',
    }}>
      <Monogram width={92} />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', color: '#205a49', fontSize: 30, letterSpacing: 3 }}>
          <div style={{ display: 'flex', width: 62, height: 3, background: '#205a49', marginRight: 20 }} />
          AI ENGINEER &amp; FULL-STACK DEVELOPER
        </div>
        <div style={{ display: 'flex', fontSize: 152, letterSpacing: -7, lineHeight: 1.1, marginTop: 16 }}>
          {SITE.name}<span style={{ color: '#205a49' }}>.</span>
        </div>
      </div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', color: '#485650',
        fontSize: 27, borderTop: '1px solid #dbded5', paddingTop: 28,
      }}>
        <div style={{ display: 'flex' }}>B.Tech AI/ML, Universal AI University</div>
        <div style={{ display: 'flex' }}>{new URL(SITE_URL).hostname}</div>
      </div>
    </div>,
    size
  );
}
