import ProjectCover from '@/components/ProjectCover';
import { SITE } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects, projectNumber } from '@/data/projects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StatusBadge } from '@/components/ProjectList';
import SystemDiagram, { describe } from '@/components/SystemDiagram';
import { diagrams } from '@/data/diagrams';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';

type Params = Promise<{ slug: string }>;

// A labelled row of the case study: small label in the left rail, content beside it.
function CaseSection({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="case-section" aria-labelledby={`${id}-label`}>
      <h2 id={`${id}-label`} className="case-label">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} — ${SITE.name}`;
  const url = '/projects/' + slug;
  const { description } = project;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, type: 'article' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const prev = projects[index - 1];
  const next = projects[index + 1];
  const diagram = diagrams[project.slug];

  // Optional facts — the strip is omitted until at least one is filled in.
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Team', value: project.team },
    { label: 'Timeline', value: project.timeline },
  ].filter((f) => f.value);

  return (
    <>
      <Navbar />
      <main id="main" className="page">
        <div className="container">
          <header className="page-head">
            <Link href="/projects" className="back-link">
              <ArrowLeftIcon /> All projects
            </Link>
            <div className="case-head">
              <div>
                <p className="page-kicker">
                  <span>Project {projectNumber(index)}</span>
                  <StatusBadge status={project.status} />
                </p>
                <h1 className="page-title">{project.title}</h1>
                <p className="page-lede">{project.tagline}</p>
                <ul className="stack" aria-label="Tech stack">
                  {project.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {(project.demoUrl || project.githubUrl) && (
                  <div className="page-actions">
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                        Live demo <ArrowUpRightIcon />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                        View on GitHub <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <figure className="case-figure">
                <ProjectCover project={project} large />
              </figure>
            </div>
          </header>

          {facts.length > 0 && (
            <dl className="facts case-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <CaseSection id="problem" label="Problem">
            <p className="prose">{project.problem}</p>
          </CaseSection>
          <CaseSection id="approach" label="Approach">
            <p className="prose">{project.approach}</p>
            {diagram && (
              <figure className="case-diagram">
                <SystemDiagram diagram={diagram} label={`System diagram: ${describe(diagram)}.`} />
                <figcaption>
                  {project.cardTitle ?? project.title} system diagram.
                  {diagram.nodes.some((n) => n.kind === 'ml') && ' Machine-learning components are highlighted in green.'}
                </figcaption>
              </figure>
            )}
          </CaseSection>
          {project.challenge && (
            <CaseSection id="challenge" label="Challenge">
              <p className="prose">{project.challenge}</p>
            </CaseSection>
          )}
          <CaseSection id="outcome" label="Outcome">
            <p className="prose">{project.outcome}</p>
          </CaseSection>

          <nav className="pager" aria-label="More projects">
            {prev ? (
              <Link href={`/projects/${prev.slug}`}>
                <span className="pager-label"><ArrowLeftIcon size={14} /> Previous</span>
                <span className="pager-title">{prev.title}</span>
              </Link>
            ) : (
              <Link href="/projects"><span className="pager-label"><ArrowLeftIcon /> All projects</span></Link>
            )}
            {next ? (
              <Link href={`/projects/${next.slug}`}>
                <span className="pager-label">Next <ArrowRightIcon size={14} /></span>
                <span className="pager-title">{next.title}</span>
              </Link>
            ) : (
              <Link href="/#contact"><span className="pager-label">Get in touch <ArrowRightIcon /></span></Link>
            )}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
