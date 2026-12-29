import { AVAILABILITY, SITE } from '@/lib/site';
import Portrait from './Portrait';
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon, LocationIcon, MailIcon } from './Icons';

export default function Hero() {
  const [first, ...rest] = SITE.name.split(' ');
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">AI Engineer &amp; Full-Stack Developer</p>
          <h1 id="hero-title" aria-label={SITE.name}>{first} <em>{rest.join(' ')}</em></h1>
          <p className="hero-sub">
            I study AI at Universal AI University and build tools to compare products, forecast rice yields and check financial news.
          </p>
          {AVAILABILITY && <p className="availability">{AVAILABILITY}</p>}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-solid">View work <ArrowDownIcon size={18} /></a>
            <a href="#contact" className="btn btn-line">Get in touch <ArrowUpRightIcon size={18} /></a>
          </div>
          <div className="hero-details">
            <div className="socials">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><GitHubIcon size={21} /></a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon size={21} /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email Yash" title={SITE.email}><MailIcon size={21} /></a>
            </div>
            <span className="hero-location"><LocationIcon size={16} /> Thane, India</span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
