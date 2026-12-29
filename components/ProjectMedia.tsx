'use client';

import { useState } from 'react';
import Link from 'next/link';
import FlipCard from './reactbits/FlipCard';
import WarmTooltip from './reactbits/WarmTooltip';
import { useEasterEggs } from './EasterEggs';

// Both faces are rendered on the server. Switch views with touch, pointer or keyboard.
export default function ProjectMedia({ slug, title, cover, diagram, badge }: {
  slug: string;
  title: string;
  cover: React.ReactNode;
  diagram?: React.ReactNode;
  badge: React.ReactNode;
}) {
  const { unlock } = useEasterEggs();
  const [showDiagram, setShowDiagram] = useState(false);
  const label = showDiagram ? 'Show project cover' : 'Show system diagram';
  const toggleDiagram = () => {
    const next = !showDiagram;
    setShowDiagram(next);
    if (next) unlock('diagram-inspector');
  };
  const frontFace = (
    <>
      {badge}
      <Link href={'/projects/' + slug} tabIndex={showDiagram ? -1 : 0} aria-label={title} className="cover-link">
        {cover}
      </Link>
    </>
  );

  return (
    <div className="project-media" data-diagram={showDiagram ? 'open' : undefined}>
      {diagram ? (
        <>
          <FlipCard
            className="project-flip"
            flipped={showDiagram}
            flipOnClick={false}
            draggable={false}
            tilt={false}
            shadow={false}
            glareOpacity={0.08}
            radius={13}
            background="#edece5"
            color="#182d26"
            front={frontFace}
            back={<div className="diagram-face">{diagram}</div>}
          />
          <WarmTooltip
            content={showDiagram ? 'Show cover' : 'System diagram'}
            surfaceColor="#182d26"
            inkColor="#fffefa"
            size="sm"
            radius={8}
            side="top"
            className="media-toggle-tip"
          >
            <button
              type="button"
              className="media-toggle"
              onClick={toggleDiagram}
              aria-label={label + ' for ' + title}
              aria-pressed={showDiagram}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {showDiagram ? (
                  <path d="M5 5l14 14M5 19 19 5" />
                ) : (
                  <>
                    <rect x="8.5" y="2.5" width="7" height="6" rx="1.25" />
                    <rect x="2" y="15.5" width="7" height="6" rx="1.25" />
                    <rect x="15" y="15.5" width="7" height="6" rx="1.25" />
                    <path d="M12 8.5V12M5.5 15.5V12h13v3.5" />
                  </>
                )}
              </svg>
            </button>
          </WarmTooltip>
        </>
      ) : (
        frontFace
      )}
    </div>
  );
}
