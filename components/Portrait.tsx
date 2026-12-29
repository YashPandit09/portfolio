import Image from 'next/image';

export default function Portrait() {
  return (
    <div className="portrait">
      <Image src="/portrait/photo.jpg" alt="Yash Pandit" width={560} height={700} preload unoptimized />
    </div>
  );
}
