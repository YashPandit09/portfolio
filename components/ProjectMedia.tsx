'use client';

import { useState } from 'react';
import Link from 'next/link';

// Both faces are rendered on the server. Switch views with touch, pointer or keyboard.
export default function ProjectMedia({ slug, title, cover, diagram, badge }: {
  slug: string;
  title: string;
  cover: React.ReactNode;
  diagram?: React.ReactNode;
  badge: React.ReactNode;
}) {
  const [showDiagram, setShowDiagram] = useState(false);
  const label = showDiagram ? 'Show project cover' : 'Show system diagram';
  return (
    <div className="project-media">
      {!showDiagram && badge}
      <Link href={'/projects/' + slug} tabIndex={-1} aria-hidden="true" className="cover-link">
        {cover}
      </Link>
      {showDiagram && <div className="diagram-face">{diagram}</div>}
      {diagram && (
        <button type="button" className="media-toggle" onClick={() => setShowDiagram(!showDiagram)}
          aria-label={label + ' for ' + title} title={label}>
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
      )}
    </div>
  );
}
