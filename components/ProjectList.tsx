import Link from 'next/link';
import type { Project, ProjectStatus } from '@/data/projects';
import { diagrams } from '@/data/diagrams';
import SystemDiagram, { describe } from './SystemDiagram';
import ProjectMedia from './ProjectMedia';
import ProjectCover from './ProjectCover';
import SpotlightCard from './reactbits/SpotlightCard';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './Icons';

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`status status-${status.toLowerCase().replace(' ', '-')}`}>{status}</span>;
}

export default function ProjectList({
  projects,
  headingLevel: Heading = 'h3',
}: {
  projects: Project[];
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <ol className="projects">
      {projects.map((project) => {
        const diagram = diagrams[project.slug];
        return (
          <li key={project.slug} className="project">
            <SpotlightCard
              theme="light"
              spotlightColor="#205a49"
              intensity={0.2}
              borderGlow={0.45}
              spotlightSize={260}
              proximity={60}
              flare={false}
              className="project-card"
            >
              <ProjectMedia
                slug={project.slug}
                title={project.title}
                badge={<StatusBadge status={project.status} />}
                cover={<ProjectCover project={project} />}
                diagram={diagram && <SystemDiagram diagram={diagram} label={describe(diagram)} />}
              />
              <Heading className="project-title">
                <Link href={`/projects/${project.slug}`}>
                  {project.cardTitle ?? project.title}
                  <ArrowRightIcon size={20} />
                </Link>
              </Heading>
              <p className="project-desc">{project.description}</p>
              <ul className="stack" aria-label="Tech stack">
                {project.stack.slice(0, 4).map(t => <li key={t}>{t}</li>)}
              </ul>
              <div className="project-links">
                <Link href={`/projects/${project.slug}`} className="text-link">Case study <ArrowRightIcon /></Link>
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    Live demo <ArrowUpRightIcon />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    <GitHubIcon /> GitHub
                  </a>
                )}
              </div>
            </SpotlightCard>
          </li>
        );
      })}
    </ol>
  );
}
