import Image from 'next/image';
import Link from 'next/link';
import type { Entry } from '@/data/experience';
import { projects } from '@/data/projects';
import { ArrowRightIcon } from './Icons';

const symbols = {
  school: <path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v6q6 5 12 0v-6M22 8v7" />,
  team: <path d="M16 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M9 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm7 0a3 3 0 0 1 0 6m1 3a5 5 0 0 1 5 5v2" />,
  award: <path d="M12 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM8 15l-1 7 5-3 5 3-1-7M9.5 9l1.5 1.5L14.5 7" />,
};

export default function EntryList({ items }: { items: Entry[] }) {
  return (
    <ul className="entries">
      {items.map((item) => {
        const linked = projects.filter((p) => item.projects?.includes(p.slug));
        return (
          <li key={item.title} className="entry">
            <p className="entry-meta">{item.meta}</p>
            <div className="entry-body">
              <h3 className="entry-title">
                {item.title}
                {item.org && <span className="entry-org"> {item.org}</span>}
              </h3>
              {item.desc && <p className="entry-desc">{item.desc}</p>}
              {linked.length > 0 && (
                <p className="entry-links">
                  {linked.map((project) => (
                    <Link key={project.slug} href={`/projects/${project.slug}`} className="text-link">
                      {project.cardTitle ?? project.title} <ArrowRightIcon size={14} />
                    </Link>
                  ))}
                </p>
              )}
            </div>
            {item.icon && (
              <div className="entry-symbol" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {symbols[item.icon]}
                </svg>
              </div>
            )}
            {item.logo && (
              <Image
                className="entry-logo"
                src={item.logo.src}
                width={item.logo.width}
                height={item.logo.height}
                sizes="64px"
                alt=""
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
