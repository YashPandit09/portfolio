import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Yash Pandit',
};

// Drawn in the same language as the project diagrams: the arrow never arrives.
function BrokenDiagram() {
  return (
    <svg className="diagram is-broken" viewBox="0 0 282 22" aria-hidden="true">
      <g className="node node-source">
        <rect x={1} y={1} width={64} height={20} rx={4} />
        <text x={33} y={11}>You</text>
      </g>
      <path className="edge" d="M65 11H121" />
      <path className="edge" d="M161 11H207" />
      <path className="broken-x" d="M133 3l16 16M149 3l-16 16" />
      <g className="node node-missing">
        <rect x={217} y={1} width={64} height={20} rx={4} />
        <text x={249} y={11}>This page</text>
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="container">
        <BrokenDiagram />
        <p className="page-kicker">404</p>
        <h1 className="page-title">This page doesn&apos;t exist.</h1>
        <p className="page-lede">The link may be broken, or the page may have moved.</p>
        <Link href="/" className="text-link">
          Back to home <ArrowRightIcon size={14} />
        </Link>
      </div>
    </main>
  );
}
