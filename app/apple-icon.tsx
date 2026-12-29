import { ImageResponse } from 'next/og';
import { Monogram } from '@/components/Icons';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ ...size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf9f5' }}>
      <Monogram width={139} />
    </div>,
    size
  );
}
