'use client';

import Image from 'next/image';
import TiltedCard from './reactbits/TiltedCard';

export default function Portrait() {
  return (
    <div className="portrait">
      <TiltedCard
        containerWidth="100%"
        containerHeight="100%"
        imageWidth="100%"
        imageHeight="100%"
        rotateAmplitude={3}
        scaleOnHover={1.015}
        glare={0.1}
        glareColor="#fffefa"
        shadow={0.3}
        parallax={0}
        radius="0.8rem"
        showTooltip={false}
        intro={false}
        className="portrait-tilt"
      >
        <div className="portrait-frame">
          <Image src="/portrait/photo.jpg" alt="Yash Pandit" width={560} height={700} preload unoptimized />
        </div>
      </TiltedCard>
    </div>
  );
}
