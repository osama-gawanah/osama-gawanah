import { messages } from "../../i18n/messages";
import type { Locale } from "../../i18n/routing";
import { homepageReelProjects, profile } from "../../data/portfolio";
import motion from "../../data/work-motion.json";

export function getWorkConfig(locale: Locale) {
  const copy = messages[locale];
  const content = {
    projects: homepageReelProjects.map(project => ({
      title: project.previewOnly ? `${project.title} · ${copy.projectPreview}` : project.title,
      image: { src: project.image, alt: copy.projectAlt + " " + project.title },
      link: project.href,
    })),
    quote: copy.quote,
    quoteName: profile.englishName,
    quoteRole: "Frontend Developer · React & Next.js",
    quoteLabel: copy.quoteLabel,
    portrait: { src: profile.portrait, alt: copy.name },
    quotePhoto: { src: profile.portrait, alt: copy.name },
  };

  // Content, responsive settings, and images are all local.
  return {
    props: {
      desktop: { ...motion.desktop, ...content },
      tablet: { ...motion.tablet, ...content },
      phone: { ...motion.phone, ...content },
    },
    sources: {},
  };
}

export const workConfig = getWorkConfig("ar");
