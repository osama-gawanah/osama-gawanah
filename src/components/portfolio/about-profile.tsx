import { DATA } from "@/data/resume";
import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import styles from "./about-profile.module.css";

const { LinkedIn, GitHub, WhatsApp, email } = DATA.contact.social;

export function AboutProfile() {
  const [givenName, ...familyName] = DATA.name.split(" ");

  return (
    <div className={styles.profile}>
      <header className={styles.identity}>
        <p className={styles.label}>About me</p>
        <h2 id="about-title" tabIndex={-1}>{givenName} <span>{familyName.join(" ")}</span></h2>
        <p className={styles.location}><MapPin size={15} aria-hidden="true" /> {DATA.location}</p>
      </header>

      <div className={styles.bio}>
        <p className={styles.role}>Frontend Developer</p>
        <p className={styles.summary}>
          I build interactive websites, storefronts, and dashboards. I work with React, Next.js, and TypeScript to turn interface designs into responsive web experiences.
        </p>

        <div className={styles.actions}>
          <Link href="/resume">View résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <a href={email.url}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>

        <nav className={styles.socials} aria-label="Social profiles">
          {[LinkedIn, GitHub, WhatsApp].map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              {name} <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
