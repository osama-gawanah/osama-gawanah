import { DATA } from "@/data/resume";

const projects = [...DATA.cinematicProjects, ...DATA.projects];

const channels = [
  { name: "Abaya", key: "abaya", title: "Abaya — Gulf Abaya Atelier", category: "Interactive fashion", embed: true },
  { name: "Menya Kuro", key: "menya", title: "Menya Kuro — Authentic Japanese Ramen", category: "Cinematic storefront", embed: true },
  { name: "Zaydak", key: "zaydak", title: "Zaydak — Smart AI Commerce", category: "Conversational commerce", embed: true },
  { name: "Mlsoon", key: "mlsoon", title: "Mlsoon AI Commerce", category: "Commerce SaaS", embed: true },
  { name: "Historic Jeddah", key: "jeddah", title: "Historic Jeddah", category: "Culture & tourism" },
  { name: "Vimto Arabia", key: "vimto", title: "Vimto Arabia", category: "Interactive brand experience", embed: true },
  { name: "Noon Alif Yaa", key: "noon", title: "Noon Alif Yaa", category: "Digital agency" },
  { name: "QSE Cloud", key: "qse", title: "QSE Cloud Platform", category: "Cloud storage" },
  { name: "Saud bin Abdulmajeed", key: "saud", title: "Saud bin Abdulmajeed", category: "Music portfolio" },
  { name: "OND", key: "ond", title: "OND — Oud & Darbuka", category: "Music platform" },
  { name: "RETM", key: "retm", title: "RETM | رتم", category: "Rhythm platform" },
  { name: "Jissr", key: "jissr", title: "Jissr Platform", category: "Construction platform" },
  { name: "Smart", key: "smart", title: "Smart AI Platform", category: "AI platform" },
  { name: "Alesayi", key: "alesayi", title: "Alesayi", category: "E-commerce" },
  { name: "Boka", key: "boka", title: "Boka", category: "Beauty booking" },
  { name: "Limelite", key: "limelite", title: "Limelite", category: "Mobile app" },
  { name: "AirClinic", key: "airclinic", title: "AirClinc AI", category: "Healthcare platform" },
] as const;

export const portfolioChannels = channels.map((channel) => {
  const project = projects.find(({ title }) => title === channel.title);
  if (!project) throw new Error(`Missing portfolio project: ${channel.title}`);

  return {
    key: channel.key,
    name: channel.name,
    category: channel.category,
    texture: `/portfolio/channels/${channel.key}.webp`,
    embed: "embed" in channel,
    href: project.href,
  };
});

export type PortfolioChannel = (typeof portfolioChannels)[number];
