import Image from 'next/image';
import type { Project } from '@/data/projects';

export default function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const source = project.image;
  if (!source) return <span className="cover-fallback">{project.domain}</span>;
  return (
    <Image
      src={source}
      alt=""
      width={720}
      height={440}
      sizes={large ? '(max-width: 960px) 90vw, 520px' : '(max-width: 760px) 90vw, 390px'}
      loading={large ? 'eager' : 'lazy'}
    />
  );
}
