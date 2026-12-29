import Link from 'next/link';
import { SITE } from '@/lib/site';
import { ArrowUpIcon, ArrowUpRightIcon } from './Icons';
import { FooterEggButton } from './EasterEggs';

export default function Footer() {
  return (
    <footer className="container footer">
      <p>© {new Date().getFullYear()} {SITE.name}</p>
      <nav aria-label="Footer">
        <FooterEggButton />
        <Link href="/projects" className="text-link">All projects</Link>
        <a href={SITE.github + '/portfolio'} target="_blank" rel="noopener noreferrer" className="text-link">
          Source <ArrowUpRightIcon size={14} />
        </a>
        <a href="#main" className="text-link">Back to top <ArrowUpIcon size={15} /></a>
      </nav>
    </footer>
  );
}
