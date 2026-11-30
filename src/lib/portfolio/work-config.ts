import { featuredProjects, profile } from "../../data/portfolio";
import motion from "../../data/work-motion.json";

const content = {
  projects: featuredProjects.map(project => ({ title: project.title, image: { src: project.image, alt: project.alt }, link: project.href })),
  quote: "أبني واجهات تجعل المنتجات أسهل استخدامًا: من منصات التجارة الإلكترونية إلى الأنظمة الطبية وحلول الذكاء الاصطناعي. أهتم بأن تعمل التفاصيل معًا، من أول تفاعل إلى آخر شاشة.",
  quoteName: profile.englishName,
  quoteRole: "Frontend Developer · React & Next.js",
  quoteLabel: "طريقتي في العمل",
  portrait: { src: profile.portrait, alt: profile.name },
  quotePhoto: { src: profile.portrait, alt: profile.name },
};

// Content, responsive motion settings, and images are all local.
export const workConfig = {
  props: {
    desktop: { ...motion.desktop, ...content },
    tablet: { ...motion.tablet, ...content },
    phone: { ...motion.phone, ...content },
  },
  sources: {},
};
