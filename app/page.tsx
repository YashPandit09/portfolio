import Link from 'next/link';
import { projects } from '@/data/projects';
import { experience, education, achievements } from '@/data/experience';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Block from '@/components/Block';
import ProjectList from '@/components/ProjectList';
import EntryList from '@/components/EntryList';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { ArrowUpRightIcon, DownloadIcon } from '@/components/Icons';
import ResumeLink from '@/components/ResumeLink';
import { GarageEggButton } from '@/components/EasterEggs';
import { canSendMail } from '@/lib/contact-config';
import SideSwitch from '@/components/SideSwitch';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Block
          id="projects"
          title="Selected work"
          aside={
            <Link href="/projects" className="text-link">
              View all projects <ArrowUpRightIcon size={17} />
            </Link>
          }
        >
          <ProjectList projects={projects.slice(0, 3)} />
        </Block>
        <Block
          id="experience"
          title="Experience"
          aside={<ResumeLink location="experience" className="text-link">Resume <DownloadIcon /></ResumeLink>}
        >
          <EntryList items={experience} />
        </Block>
        <Skills />
        <Block id="education" title="Education">
          <EntryList items={education} />
        </Block>
        <Block id="achievements" title="Achievements" aside={<GarageEggButton />}>
          <EntryList items={achievements} />
        </Block>
        <Contact formEnabled={canSendMail()} />
        <SideSwitch />
      </main>
      <Footer />
    </>
  );
}
