import Link from 'next/link';
import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import { SITE } from '@/lib/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectList from '@/components/ProjectList';
import { ArrowLeftIcon } from '@/components/Icons';

const title = 'Projects — ' + SITE.name;
const description = 'Explore my work in applied AI, full-stack development and decentralized energy systems.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title, description, url: '/projects', siteName: SITE.name, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function ProjectsPage() {
  const liveCount = projects.filter(p => p.status === 'Live').length;
  return (
    <>
      <Navbar />
      <main id="main" className="page">
        <div className="container">
          <header className="page-head">
            <Link href="/#projects" className="back-link">
              <ArrowLeftIcon /> Selected work
            </Link>
            <p className="page-kicker">{projects.length} projects · {liveCount} live</p>
            <h1 className="page-title">All projects<span className="accent-text">.</span></h1>
          </header>
          <ProjectList projects={projects} headingLevel="h2" />
        </div>
      </main>
      <Footer />
    </>
  );
}
