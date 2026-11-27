import { RoomStage } from "@/components/portfolio/room-stage";
import { AboutProfile } from "@/components/portfolio/about-profile";
import styles from "@/components/portfolio/portfolio.module.css";
import { portfolioChannels } from "@/data/portfolio";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";

const description = "Frontend developer based in Gaza, Palestine. Explore my interactive websites, commerce platforms, and selected projects in an immersive CRT gallery.";

export const metadata: Metadata = {
  title: { absolute: `${DATA.name} | Frontend Developer` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: `${DATA.name} | Frontend Developer`, description, type: "website", url: DATA.url, images: ["/portfolio/channels/abaya.webp"] },
};

export default function Home() {
  return (
    <main className={styles.page}>
      <a className={styles.skip} href="#work">Skip to project channels</a>
      <RoomStage
        name={DATA.name}
        location={DATA.location}
        contactHref={DATA.contact.social.email.url}
        channels={portfolioChannels}
        about={<AboutProfile />}
      />
    </main>
  );
}

