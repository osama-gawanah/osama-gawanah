import type { Locale } from "@/i18n/routing";
import { messages } from "@/i18n/messages";
import { PortfolioShell } from "./portfolio-shell";
import { ProjectGrid } from "./work-gallery";
import { WorkReel } from "./work-reel";

export function WorkPage({ locale }: { locale: Locale }) {
  const copy = messages[locale];

  return (
    <PortfolioShell scrollPage="work">
      <main id="main-content">
        <WorkReel />
        <section
          id="work-projects"
          data-footer-edge-source=""
          aria-labelledby="work-projects-title"
          className="relative mx-auto w-full max-w-[var(--site-max)] scroll-mt-24 bg-[var(--paper)] px-5 pb-24 pt-14 sm:px-8 sm:pb-36 sm:pt-20"
        >
          <h2 id="work-projects-title" className="!mb-8 border-b border-[var(--rule)] pb-5 text-3xl font-normal [font-family:var(--title-font)] sm:text-5xl">
            {copy.workBrowse}
          </h2>
          <ProjectGrid />
        </section>
      </main>
    </PortfolioShell>
  );
}
