import { ImageResponse } from 'next/og';
import { Monogram } from '@/components/Icons';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div style={{ ...size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf9f5' }}>
      <Monogram width={394} />
    </div>,
    size
  );
}
