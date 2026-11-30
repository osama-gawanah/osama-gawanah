import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { cv } from "@/data/cv";
import owner from "@/data/owner.json";
import { profile } from "@/data/portfolio";
import "./cv.css";

export const metadata: Metadata = {
  title: "CV",
  description: `${owner.name}, ${cv.title} and ${cv.specialty}. Experience, technical skills, projects, and a downloadable CV.`,
};

export default function CVPage() {
  return (
    <PortfolioShell>
      <main id="main-content" className="resume-page" dir="ltr" lang="en" data-footer-edge-source="">
        <article className="resume-sheet" aria-labelledby="resume-title">
          <header className="resume-header">
            <Image className="resume-mark" src={profile.logo} width={60} height={60} alt="" priority unoptimized />
            <p className="resume-name">{owner.name}</p>
            <h1 id="resume-title">{cv.title}</h1>
            <p className="resume-specialty">{cv.specialty}</p>
            <p className="resume-summary"><strong>{cv.summaryLead}</strong> {cv.summaryDetail}</p>
            <a className="resume-download" href="/OSAMA_GAWANAH_CV.pdf" download>
              <ArrowDownToLine size={17} aria-hidden="true" />
              Download CV
            </a>
            <ul className="resume-contacts" aria-label="Contact and profiles">
              {cv.contacts.map(({ href, label }) => (
                <li key={label}>{href ? <a href={href}>{label}</a> : label}</li>
              ))}
            </ul>
          </header>

          <section className="resume-section" aria-labelledby="resume-skills">
            <h2 id="resume-skills">Technical Skills</h2>
            <div className="resume-skill-groups">
              {cv.skills.map(({ label, items }) => (
                <div className="resume-skill-group" key={label}>
                  <h3>{label}</h3>
                  <ul className="resume-tags">{items.map(skill => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section" aria-labelledby="resume-experience">
            <h2 id="resume-experience">Professional Experience</h2>
            <ol className="resume-timeline">
              {cv.experience.map(job => {
                const company = owner.work.find(entry => entry.company === job.company);

                return (
                  <li className="resume-job" key={job.company}>
                    <div className="resume-logo" aria-hidden="true">
                      {company ? (
                        <Image src={company.logoUrl} width={44} height={44} alt="" unoptimized />
                      ) : job.company[0]}
                    </div>
                    <div className="resume-entry">
                      <div className="resume-entry-head">
                        <div>
                          <h3>{job.role}</h3>
                          <p className="resume-entry-meta">
                            <span className="resume-organization">{job.company}</span>
                            <span>{job.location}</span>
                            {job.detail && <span>{job.detail}</span>}
                          </p>
                        </div>
                        <p className="resume-date">{job.dates}</p>
                      </div>
                      <ul className="resume-highlights">
                        {job.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="resume-section" aria-labelledby="resume-projects">
            <h2 id="resume-projects">Featured Projects &amp; Creative Work</h2>
            <ul className="resume-projects">
              {cv.projects.map(project => (
                <li key={project.href}>
                  <h3><a href={project.href}>{project.title}<ArrowUpRight size={16} aria-hidden="true" /></a></h3>
                  <p className="resume-tools">{project.tools}</p>
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section" aria-labelledby="resume-education">
            <h2 id="resume-education">Education</h2>
            <div className="resume-education">
              <div className="resume-logo" aria-hidden="true">
                <Image src={cv.education.logoUrl} width={44} height={44} alt="" unoptimized />
              </div>
              <div className="resume-entry-head">
                <div>
                  <h3>{cv.education.degree}</h3>
                  <p className="resume-entry-meta">{cv.education.school}</p>
                </div>
                <p className="resume-date">Graduated {cv.education.year}</p>
              </div>
            </div>
          </section>

          <section className="resume-section" aria-labelledby="resume-languages">
            <h2 id="resume-languages">Languages</h2>
            <dl className="resume-languages">
              {cv.languages.map(language => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.proficiency}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </main>
    </PortfolioShell>
  );
}
