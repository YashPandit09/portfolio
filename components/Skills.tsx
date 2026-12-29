import { skillGroups } from '@/data/skills';
import Block from './Block';
import { GymEggButton } from './EasterEggs';

// The headings and tools are readable without hovering, filtering or opening a menu.
const icons = {
  code: <path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18" />,
  model: <><circle cx="12" cy="5" r="3" /><circle cx="5" cy="18" r="3" /><circle cx="19" cy="18" r="3" /><path d="m10.5 8-4 7m7-7 4 7m-9.5 3h8" /></>,
  web: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 9h20M5.5 6.5h.1m3 0h.1M9 9v11" /></>,
  data: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  cloud: <path d="M6 19a5 5 0 0 1-1-9.9A7.1 7.1 0 0 1 19 11a4 4 0 0 1 0 8M12 21V11m-4 4 4-4 4 4" />,
  hardware: <><rect x="5" y="5" width="14" height="14" rx="2" /><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z" /></>,
};

export default function Skills() {
  return (
    <Block id="skills" title="Skills" aside={<GymEggButton />}>
      <ul className="skill-groups">
        {skillGroups.map(({ title, icon, skills }) => (
          <li key={title}>
            <h3>
              <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                {icons[icon]}
              </svg>
              {title}
            </h3>
            <p>{skills.join(', ')}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
